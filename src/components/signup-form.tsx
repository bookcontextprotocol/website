"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

const ERROR_MESSAGE =
  "Unable to subscribe. Check your email and try again.";

export function SignupForm() {
  const errorId = useId();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!firstName || !lastName || !email) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || ERROR_MESSAGE);
      }

      setStatus("success");
      setFirstName("");
      setLastName("");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : ERROR_MESSAGE);
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-2" role="status">
        <span className="inline-block size-1.5 bg-accent" aria-hidden="true" />
        <p className="text-sm text-foreground">
          You&apos;re in. We&apos;ll send spec updates as BCP evolves.
        </p>
      </div>
    );
  }

  const inputClasses =
    "h-11 border border-border bg-muted px-4 text-base sm:text-sm text-foreground placeholder:text-muted-foreground transition-colors hover:bg-[var(--muted-hover)] focus:border-foreground";

  const describedBy = status === "error" ? errorId : undefined;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-3 sm:max-w-lg">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-1 block text-xs text-muted-foreground">
              First name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ada"
              aria-invalid={status === "error" ? true : undefined}
              aria-describedby={describedBy}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="lastName" className="mb-1 block text-xs text-muted-foreground">
              Last name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Lovelace"
              aria-invalid={status === "error" ? true : undefined}
              aria-describedby={describedBy}
              className={inputClasses}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[3fr_2fr]">
          <div>
            <label htmlFor="email" className="mb-1 block text-xs text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-invalid={status === "error" ? true : undefined}
              aria-describedby={describedBy}
              className={inputClasses}
            />
          </div>
          <div className="flex flex-col justify-end">
            <button
              type="submit"
              disabled={status === "submitting"}
              className={cn(
                "btn-press btn-glow h-11 border border-foreground bg-foreground text-sm text-background transition-colors",
                "disabled:opacity-50"
              )}
            >
              {status === "submitting" ? "Subscribing..." : "Stay in the loop"}
            </button>
          </div>
        </div>
      </div>
      {status === "error" && (
        <p id={errorId} role="alert" className="mt-3 text-sm text-error">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
