import AVFoundation
import Foundation

@MainActor
final class MunsitTTSClient {
    private let proxyURL: URL
    private let session: URLSession
    private var audioPlayer: AVAudioPlayer?
    private let fallbackSpeechSynthesizer = AVSpeechSynthesizer()

    init(proxyURL: String) {
        self.proxyURL = URL(string: proxyURL)!

        let configuration = URLSessionConfiguration.default
        configuration.timeoutIntervalForRequest = 60
        configuration.timeoutIntervalForResource = 120
        self.session = URLSession(configuration: configuration)
    }

    func speakText(_ text: String) async throws {
        var request = URLRequest(url: proxyURL)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("audio/wav", forHTTPHeaderField: "Accept")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["text": text])

        let data: Data
        let response: URLResponse

        do {
            (data, response) = try await session.data(for: request)
        } catch {
            try Task.checkCancellation()
            speakUsingLocalFallback(text)
            return
        }

        guard let httpResponse = response as? HTTPURLResponse,
              (200...299).contains(httpResponse.statusCode) else {
            let statusCode = (response as? HTTPURLResponse)?.statusCode ?? -1
            print("Munsit TTS unavailable (HTTP \(statusCode)), using local speech")
            speakUsingLocalFallback(text)
            return
        }

        try Task.checkCancellation()

        let player = try AVAudioPlayer(data: data)
        audioPlayer = player
        player.play()
        print("Munsit TTS: playing \(data.count / 1024)KB audio")
    }

    var isPlaying: Bool {
        (audioPlayer?.isPlaying ?? false) || fallbackSpeechSynthesizer.isSpeaking
    }

    func stopPlayback() {
        audioPlayer?.stop()
        audioPlayer = nil
        fallbackSpeechSynthesizer.stopSpeaking(at: .immediate)
    }

    private func speakUsingLocalFallback(_ text: String) {
        let utterance = AVSpeechUtterance(string: text)
        let containsArabicText = text.unicodeScalars.contains { unicodeScalar in
            (0x0600...0x06FF).contains(unicodeScalar.value)
        }

        if containsArabicText,
           let arabicVoice = AVSpeechSynthesisVoice(language: "ar-SA") {
            utterance.voice = arabicVoice
        }

        fallbackSpeechSynthesizer.speak(utterance)
    }
}
