import AVFoundation
import Foundation

struct MunsitStreamingTranscriptionProviderError: LocalizedError {
    let message: String

    var errorDescription: String? {
        message
    }
}

final class MunsitStreamingTranscriptionProvider: BuddyTranscriptionProvider {
    private static let websocketProxyURL = "wss://clicky-proxy.gyider.workers.dev/transcribe-stream"

    let displayName = "Munsit Arabic + English"
    let requiresSpeechRecognitionPermission = true

    var isConfigured: Bool { true }
    var unavailableExplanation: String? { nil }

    private let sharedWebSocketURLSession = URLSession(configuration: .default)
    private let appleSpeechFallbackProvider = AppleSpeechTranscriptionProvider()

    func startStreamingSession(
        keyterms: [String],
        onTranscriptUpdate: @escaping (String) -> Void,
        onFinalTranscriptReady: @escaping (String) -> Void,
        onError: @escaping (Error) -> Void
    ) async throws -> any BuddyStreamingTranscriptionSession {
        let session = MunsitStreamingTranscriptionSession(
            websocketProxyURL: Self.websocketProxyURL,
            urlSession: sharedWebSocketURLSession,
            onTranscriptUpdate: onTranscriptUpdate,
            onFinalTranscriptReady: onFinalTranscriptReady,
            onError: onError
        )

        do {
            try await session.open()
            return session
        } catch {
            print("Munsit transcription unavailable, using Apple Speech: \(error.localizedDescription)")
            return try await appleSpeechFallbackProvider.startStreamingSession(
                keyterms: keyterms,
                onTranscriptUpdate: onTranscriptUpdate,
                onFinalTranscriptReady: onFinalTranscriptReady,
                onError: onError
            )
        }
    }
}

private final class MunsitStreamingTranscriptionSession: BuddyStreamingTranscriptionSession {
    private struct MessageEnvelope: Decodable {
        let type: String
    }

    private struct ResultsMessage: Decodable {
        let transcript: String?
        let turnIdentifier: Int?
        let isFinal: Bool?
        let speechFinal: Bool?

        private enum CodingKeys: String, CodingKey {
            case transcript
            case turnIdentifier = "turn_id"
            case isFinal = "is_final"
            case speechFinal = "speech_final"
        }
    }

    private struct MetadataMessage: Decodable {
        let audioSecondsBilled: Double?

        private enum CodingKeys: String, CodingKey {
            case audioSecondsBilled = "audio_seconds_billed"
        }
    }

    private struct ErrorMessage: Decodable {
        let message: String?
        let recoverable: Bool?
    }

    private static let targetSampleRate = 16_000.0
    private static let explicitFinalTranscriptGracePeriodSeconds = 3.5
    private static let keepAliveIntervalSeconds = 8.0

    let finalTranscriptFallbackDelaySeconds: TimeInterval = 5.0

    private let websocketProxyURL: String
    private let urlSession: URLSession
    private let onTranscriptUpdate: (String) -> Void
    private let onFinalTranscriptReady: (String) -> Void
    private let onError: (Error) -> Void

    private let stateQueue = DispatchQueue(label: "com.learningbuddy.munsit.state")
    private let sendQueue = DispatchQueue(label: "com.learningbuddy.munsit.send")
    private let audioPCM16Converter = BuddyPCM16AudioConverter(targetSampleRate: targetSampleRate)

    private var webSocketTask: URLSessionWebSocketTask?
    private var readyContinuation: CheckedContinuation<Void, Error>?
    private var hasResolvedReadyContinuation = false
    private var isSessionReady = false
    private var hasDeliveredFinalTranscript = false
    private var isAwaitingExplicitFinalTranscript = false
    private var latestTranscriptText = ""
    private var activeTurnIdentifier: Int?
    private var activeTurnTranscriptText = ""
    private var storedTurnTranscriptsByIdentifier: [Int: String] = [:]
    private var explicitFinalTranscriptDeadlineWorkItem: DispatchWorkItem?
    private var keepAliveTimer: DispatchSourceTimer?

    init(
        websocketProxyURL: String,
        urlSession: URLSession,
        onTranscriptUpdate: @escaping (String) -> Void,
        onFinalTranscriptReady: @escaping (String) -> Void,
        onError: @escaping (Error) -> Void
    ) {
        self.websocketProxyURL = websocketProxyURL
        self.urlSession = urlSession
        self.onTranscriptUpdate = onTranscriptUpdate
        self.onFinalTranscriptReady = onFinalTranscriptReady
        self.onError = onError
    }

    func open() async throws {
        guard let websocketURL = URL(string: websocketProxyURL) else {
            throw MunsitStreamingTranscriptionProviderError(message: "Munsit websocket URL is invalid.")
        }

        let webSocketTask = urlSession.webSocketTask(with: websocketURL)
        self.webSocketTask = webSocketTask

        try await withCheckedThrowingContinuation { continuation in
            stateQueue.async {
                self.readyContinuation = continuation
                webSocketTask.resume()
                self.startKeepAliveTimer()
                self.receiveNextMessage()
            }
        }
    }

    func appendAudioBuffer(_ audioBuffer: AVAudioPCMBuffer) {
        guard let audioPCM16Data = audioPCM16Converter.convertToPCM16Data(from: audioBuffer),
              !audioPCM16Data.isEmpty else {
            return
        }

        sendQueue.async { [weak self] in
            guard let self, let webSocketTask = self.webSocketTask else { return }
            webSocketTask.send(.data(audioPCM16Data)) { [weak self] error in
                if let error {
                    self?.failSession(with: error)
                }
            }
        }
    }

    func requestFinalTranscript() {
        stateQueue.async {
            guard !self.hasDeliveredFinalTranscript else { return }
            self.isAwaitingExplicitFinalTranscript = true
            self.stopKeepAliveTimer()
            self.scheduleExplicitFinalTranscriptDeadline()
            self.sendJSONMessage(["type": "CloseStream"])
        }
    }

    func cancel() {
        stateQueue.async {
            self.explicitFinalTranscriptDeadlineWorkItem?.cancel()
            self.explicitFinalTranscriptDeadlineWorkItem = nil
            self.stopKeepAliveTimer()
            self.webSocketTask?.cancel(with: .goingAway, reason: nil)
            self.webSocketTask = nil
        }
    }

    private func startKeepAliveTimer() {
        let keepAliveTimer = DispatchSource.makeTimerSource(queue: sendQueue)
        keepAliveTimer.schedule(
            deadline: .now() + Self.keepAliveIntervalSeconds,
            repeating: Self.keepAliveIntervalSeconds
        )
        keepAliveTimer.setEventHandler { [weak self] in
            self?.sendJSONMessage(["type": "KeepAlive"])
        }
        self.keepAliveTimer = keepAliveTimer
        keepAliveTimer.resume()
    }

    private func stopKeepAliveTimer() {
        keepAliveTimer?.cancel()
        keepAliveTimer = nil
    }

    private func receiveNextMessage() {
        webSocketTask?.receive { [weak self] result in
            guard let self else { return }

            switch result {
            case .success(let message):
                switch message {
                case .string(let text):
                    self.handleIncomingTextMessage(text)
                case .data(let data):
                    if let text = String(data: data, encoding: .utf8) {
                        self.handleIncomingTextMessage(text)
                    }
                @unknown default:
                    break
                }

                self.receiveNextMessage()
            case .failure(let error):
                self.failSession(with: error)
            }
        }
    }

    private func handleIncomingTextMessage(_ text: String) {
        guard let messageData = text.data(using: .utf8) else { return }

        do {
            let envelope = try JSONDecoder().decode(MessageEnvelope.self, from: messageData)

            switch envelope.type.lowercased() {
            case "metadata":
                let metadataMessage = try JSONDecoder().decode(MetadataMessage.self, from: messageData)
                handleMetadataMessage(metadataMessage)
            case "results":
                let resultsMessage = try JSONDecoder().decode(ResultsMessage.self, from: messageData)
                handleResultsMessage(resultsMessage)
            case "error":
                let errorMessage = try JSONDecoder().decode(ErrorMessage.self, from: messageData)
                let messageText = errorMessage.message ?? "Munsit returned an error."
                let error = MunsitStreamingTranscriptionProviderError(message: messageText)

                if errorMessage.recoverable != true {
                    failSession(with: error)
                }
            default:
                break
            }
        } catch {
            failSession(with: error)
        }
    }

    private func handleMetadataMessage(_ metadataMessage: MetadataMessage) {
        resolveReadyContinuationIfNeeded(with: .success(()))

        guard metadataMessage.audioSecondsBilled != nil else { return }

        stateQueue.async {
            guard self.isAwaitingExplicitFinalTranscript else { return }
            self.deliverFinalTranscriptIfNeeded(self.bestAvailableTranscriptText())
        }
    }

    private func handleResultsMessage(_ resultsMessage: ResultsMessage) {
        let transcriptText = resultsMessage.transcript?
            .trimmingCharacters(in: .whitespacesAndNewlines) ?? ""

        stateQueue.async {
            let turnIdentifier = resultsMessage.turnIdentifier
                ?? self.activeTurnIdentifier
                ?? ((self.storedTurnTranscriptsByIdentifier.keys.max() ?? -1) + 1)

            if resultsMessage.isFinal == true {
                if !transcriptText.isEmpty {
                    self.storedTurnTranscriptsByIdentifier[turnIdentifier] = transcriptText
                }
                self.activeTurnIdentifier = nil
                self.activeTurnTranscriptText = ""
            } else {
                self.activeTurnIdentifier = turnIdentifier
                self.activeTurnTranscriptText = transcriptText
            }

            let fullTranscriptText = self.composeFullTranscript()
            self.latestTranscriptText = fullTranscriptText

            if !fullTranscriptText.isEmpty {
                self.onTranscriptUpdate(fullTranscriptText)
            }

            guard self.isAwaitingExplicitFinalTranscript,
                  resultsMessage.isFinal == true else {
                return
            }

            self.explicitFinalTranscriptDeadlineWorkItem?.cancel()
            self.explicitFinalTranscriptDeadlineWorkItem = nil
            self.deliverFinalTranscriptIfNeeded(self.bestAvailableTranscriptText())
        }
    }

    private func composeFullTranscript() -> String {
        let committedTranscriptSegments = storedTurnTranscriptsByIdentifier
            .sorted(by: { $0.key < $1.key })
            .map(\.value)
            .filter { !$0.isEmpty }

        var transcriptSegments = committedTranscriptSegments
        let trimmedActiveTurnTranscriptText = activeTurnTranscriptText
            .trimmingCharacters(in: .whitespacesAndNewlines)

        if !trimmedActiveTurnTranscriptText.isEmpty {
            transcriptSegments.append(trimmedActiveTurnTranscriptText)
        }

        return transcriptSegments.joined(separator: " ")
    }

    private func bestAvailableTranscriptText() -> String {
        let composedTranscriptText = composeFullTranscript()
            .trimmingCharacters(in: .whitespacesAndNewlines)

        if !composedTranscriptText.isEmpty {
            return composedTranscriptText
        }

        return latestTranscriptText.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private func scheduleExplicitFinalTranscriptDeadline() {
        explicitFinalTranscriptDeadlineWorkItem?.cancel()

        let deadlineWorkItem = DispatchWorkItem { [weak self] in
            self?.stateQueue.async {
                guard let self else { return }
                self.deliverFinalTranscriptIfNeeded(self.bestAvailableTranscriptText())
            }
        }

        explicitFinalTranscriptDeadlineWorkItem = deadlineWorkItem
        DispatchQueue.main.asyncAfter(
            deadline: .now() + Self.explicitFinalTranscriptGracePeriodSeconds,
            execute: deadlineWorkItem
        )
    }

    private func deliverFinalTranscriptIfNeeded(_ transcriptText: String) {
        guard !hasDeliveredFinalTranscript else { return }
        hasDeliveredFinalTranscript = true
        explicitFinalTranscriptDeadlineWorkItem?.cancel()
        explicitFinalTranscriptDeadlineWorkItem = nil
        stopKeepAliveTimer()
        onFinalTranscriptReady(transcriptText)
    }

    private func sendJSONMessage(_ payload: [String: Any]) {
        guard let jsonData = try? JSONSerialization.data(withJSONObject: payload),
              let jsonString = String(data: jsonData, encoding: .utf8) else {
            return
        }

        sendQueue.async { [weak self] in
            guard let self, let webSocketTask = self.webSocketTask else { return }
            webSocketTask.send(.string(jsonString)) { [weak self] error in
                if let error {
                    self?.failSession(with: error)
                }
            }
        }
    }

    private func failSession(with error: Error) {
        resolveReadyContinuationIfNeeded(with: .failure(error))

        stateQueue.async {
            guard self.isSessionReady else {
                self.stopKeepAliveTimer()
                return
            }
            guard !self.hasDeliveredFinalTranscript else { return }

            let latestTranscriptText = self.bestAvailableTranscriptText()
            if self.isAwaitingExplicitFinalTranscript && !latestTranscriptText.isEmpty {
                self.deliverFinalTranscriptIfNeeded(latestTranscriptText)
                return
            }

            self.stopKeepAliveTimer()
            self.onError(error)
        }
    }

    private func resolveReadyContinuationIfNeeded(with result: Result<Void, Error>) {
        stateQueue.async {
            guard !self.hasResolvedReadyContinuation else { return }
            self.hasResolvedReadyContinuation = true

            switch result {
            case .success:
                self.isSessionReady = true
                self.readyContinuation?.resume()
            case .failure(let error):
                self.readyContinuation?.resume(throwing: error)
            }

            self.readyContinuation = nil
        }
    }
}
