"use client";

import { useMutation } from "convex/react";
import { useState, type FormEvent } from "react";
import { api } from "@/convex/_generated/api";
import { CursorAwareSurface } from "@/components/CursorAwareSurface";
import { MagneticCta } from "@/components/MagneticCta";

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
        <p className="mt-4 max-w-xl text-lg text-paper/72 sm:text-xl">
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
        <label className="group flex-1">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] text-paper/65 uppercase">
            Work email
          </span>
          <CursorAwareSurface className="mt-3">
            <span className="relative block">
            <input
              type="email"
              required
              value={email}
              onChange={(changeEvent) => setEmail(changeEvent.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
              className="w-full border-b border-mist/25 bg-transparent pb-3 text-lg text-paper transition-colors duration-300 outline-none placeholder:text-paper/40 sm:text-xl"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 group-focus-within:scale-x-100" />
            </span>
          </CursorAwareSurface>
        </label>
        <label className="group flex-1">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] text-paper/65 uppercase">
            Company
          </span>
          <CursorAwareSurface className="mt-3">
            <span className="relative block">
            <input
              type="text"
              required
              value={company}
              onChange={(changeEvent) => setCompany(changeEvent.target.value)}
              placeholder="Acme Inc."
              autoComplete="organization"
              className="w-full border-b border-mist/25 bg-transparent pb-3 text-lg text-paper transition-colors duration-300 outline-none placeholder:text-paper/40 sm:text-xl"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 group-focus-within:scale-x-100" />
            </span>
          </CursorAwareSurface>
        </label>
      </div>

      <div className="mt-10">
        <MagneticCta
          as="button"
          type="submit"
          disabled={submissionState === "submitting"}
          showArrow={false}
        >
          {submissionState === "submitting" ? "Joining…" : "Join the waitlist"}
        </MagneticCta>
      </div>

      {submissionState === "error" && (
        <p role="alert" className="mt-6 text-sm text-paper/72">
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
