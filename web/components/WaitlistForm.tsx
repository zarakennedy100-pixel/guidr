"use client";

import { useMutation } from "convex/react";
import { useState, type FormEvent } from "react";
import { api } from "@/convex/_generated/api";

const isConvexConfigured = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubmissionState = "idle" | "submitting" | "submitted" | "error";

type WaitlistFormViewProps = {
  submitWaitlistSignup: (email: string, company: string) => Promise<void>;
};

function WaitlistFormView({ submitWaitlistSignup }: WaitlistFormViewProps) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setSubmissionState("error");
      setErrorMessage("Please enter a valid work email address.");
      return;
    }

    if (trimmedCompany.length === 0) {
      setSubmissionState("error");
      setErrorMessage("Please enter your company name.");
      return;
    }

    setSubmissionState("submitting");
    setErrorMessage("");

    try {
      await submitWaitlistSignup(trimmedEmail, trimmedCompany);
      setSubmissionState("submitted");
      setEmail("");
      setCompany("");
    } catch {
      setSubmissionState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  if (submissionState === "submitted") {
    return (
      <div className="mt-12 sm:mt-16">
        <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">
          You&rsquo;re on the list
        </p>
        <p className="mt-4 max-w-xl text-lg text-mist/80 sm:text-xl">
          We&rsquo;ll be in touch when Guidr is ready for your stack.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-12 w-full max-w-2xl sm:mt-16"
      noValidate
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        <label className="flex-1">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] text-mist/50 uppercase">
            Work email
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(changeEvent) => setEmail(changeEvent.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            className="mt-3 w-full border-b border-mist/25 bg-transparent pb-3 text-lg text-paper transition-colors duration-300 outline-none placeholder:text-mist/30 focus:border-signal sm:text-xl"
          />
        </label>
        <label className="flex-1">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] text-mist/50 uppercase">
            Company
          </span>
          <input
            type="text"
            required
            value={company}
            onChange={(changeEvent) => setCompany(changeEvent.target.value)}
            placeholder="Acme Inc."
            autoComplete="organization"
            className="mt-3 w-full border-b border-mist/25 bg-transparent pb-3 text-lg text-paper transition-colors duration-300 outline-none placeholder:text-mist/30 focus:border-signal sm:text-xl"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submissionState === "submitting"}
        className="mt-10 cursor-pointer rounded-full bg-signal px-9 py-4 text-sm font-semibold tracking-wide text-ink transition-opacity duration-300 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal disabled:cursor-wait disabled:opacity-60 sm:text-base"
      >
        {submissionState === "submitting" ? "Joining…" : "Join the waitlist"}
      </button>

      {submissionState === "error" && (
        <p role="alert" className="mt-6 text-sm text-mist/70">
          {errorMessage}
        </p>
      )}
    </form>
  );
}

function ConvexBackedWaitlistForm() {
  const joinWaitlist = useMutation(api.waitlist.join);

  return (
    <WaitlistFormView
      submitWaitlistSignup={async (email, company) => {
        await joinWaitlist({ email, company });
      }}
    />
  );
}

export function WaitlistForm() {
  // NEXT_PUBLIC_CONVEX_URL is inlined at build time, so this branch is fixed
  // for a given deployment and never changes between renders.
  if (!isConvexConfigured) {
    return (
      <WaitlistFormView
        submitWaitlistSignup={async () => {
          throw new Error("Convex deployment URL is not configured.");
        }}
      />
    );
  }

  return <ConvexBackedWaitlistForm />;
}
