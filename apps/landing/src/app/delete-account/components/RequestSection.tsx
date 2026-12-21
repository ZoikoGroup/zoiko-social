"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Clock, Lock, Mail, Shield, Trash2, type LucideIcon } from "lucide-react";
import { DELETE_LINKS } from "../links";

const STEPS = ["Request", "Verify", "Confirm", "Received"] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Optional +, then 7–15 digits; spaces, dots, dashes and brackets allowed. */
const PHONE = /^\+?[\d\s().-]{7,20}$/;

function validate(value: string): string | null {
  const v = value.trim();
  if (!v) return "Enter the email address or mobile number linked to your account.";
  if (v.includes("@")) return EMAIL.test(v) ? null : "Enter a valid email address.";
  const digits = v.replace(/\D/g, "").length;
  return PHONE.test(v) && digits >= 7 && digits <= 15
    ? null
    : "Enter a valid mobile number, including the country code.";
}

export default function RequestSection() {
  return (
    <section id="request-form" className="scroll-mt-24 bg-white">
      <div className="mx-auto grid max-w-[1232px] items-start gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
        <RequestForm />
        <DataSummary />
      </div>
    </section>
  );
}

function RequestForm() {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problem = validate(value);
    setError(problem);
    if (problem) return;
    // Verification happens by signing in; deletion is then confirmed in Settings › Account.
    window.location.assign(DELETE_LINKS.signInToDelete);
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_40px_-24px_rgba(15,43,51,0.25)] sm:p-12">
      <ol className="grid grid-cols-4 gap-2" aria-label="Request progress">
        {STEPS.map((step, i) => {
          const current = i === 0;
          return (
            <li key={step} aria-current={current ? "step" : undefined}>
              <span className={`block h-1 rounded-full ${current ? "bg-[#0B6475]" : "bg-slate-200"}`} />
              <span className="mt-3 flex items-center gap-2 text-sm">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                    current ? "bg-[#0B6475] text-white" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`hidden sm:inline ${current ? "font-medium text-[#0A3A46]" : "text-slate-500"}`}>
                  {step}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      <h2 className="mt-8 text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">Request account deletion</h2>
      <p className="mt-3 text-slate-600">Enter the email address or mobile number linked to your account.</p>

      <form onSubmit={onSubmit} noValidate className="mt-8">
        <label htmlFor="account-contact" className="block text-sm font-bold text-[#0A3A46]">
          Account email or mobile number <span className="text-red-600" aria-hidden>*</span>
        </label>
        <div className="relative mt-3">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden />
          <input
            id="account-contact"
            name="contact"
            type="text"
            inputMode="email"
            autoComplete="username"
            required
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            placeholder="name@example.com or +1 …"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "account-contact-error" : "account-contact-hint"}
            className={`w-full rounded-xl border bg-white py-4 pl-11 pr-4 text-[#0A3A46] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              error ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-[#0B6475] focus:ring-[#0B6475]/20"
            }`}
          />
        </div>
        {error ? (
          <p id="account-contact-error" role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        ) : (
          <p id="account-contact-hint" className="mt-2 text-sm text-slate-500">
            Use the contact method associated with your account.
          </p>
        )}

        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#0B6475] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#0D7488] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6475] focus-visible:ring-offset-2"
        >
          <Lock className="h-4 w-4" aria-hidden /> Continue securely
        </button>
      </form>

      <div className="mt-6 space-y-2 border-t border-slate-200 pt-6 text-sm text-slate-600">
        <p>
          Already signed in?{" "}
          <Link href={DELETE_LINKS.accountSettings} className="font-semibold text-[#0B6475] underline underline-offset-2">
            Continue with your account securely
          </Link>
          .
        </p>
        <p>
          Can&apos;t access your registered email or phone?{" "}
          <Link href={DELETE_LINKS.contactSupport} className="font-semibold text-[#0B6475] underline underline-offset-2">
            Get help with account deletion
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

const SUMMARY: ReadonlyArray<{ icon: LucideIcon; title: string; body: ReactNode }> = [
  {
    icon: Trash2,
    title: "What will be deleted?",
    body: "Your account, profile and associated personal data, including your posts, media, listings and activity, subject to the exceptions below.",
  },
  {
    icon: Shield,
    title: "What may be retained?",
    body: (
      <>
        Limited data needed for legal obligations, security, fraud prevention or other valid grounds, as described
        in our{" "}
        <Link href={DELETE_LINKS.privacyPolicy} className="font-semibold text-[#0B6475] underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </>
    ),
  },
  {
    icon: Clock,
    title: "How long will it take?",
    body: (
      <>
        After verification, we&apos;ll process your request and send a status update. Deletion is completed within{" "}
        <strong className="font-bold text-[#0A3A46]">[approved period, e.g. 30 days]</strong>.
      </>
    ),
  },
];

function DataSummary() {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold text-[#0A3A46]">What happens to your data</h2>
      <ul className="mt-4 divide-y divide-slate-200">
        {SUMMARY.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex gap-4 py-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F7]">
              <Icon className="h-5 w-5 text-[#0B6475]" aria-hidden />
            </span>
            <div>
              <h3 className="font-bold text-[#0A3A46]">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
