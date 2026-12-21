import Image from "next/image";
import Link from "next/link";
import { Check, Lock } from "lucide-react";
import { DELETE_LINKS } from "../links";

const STEPS = [
  { title: "Request", body: "Enter your email or phone" },
  { title: "Verify", body: "Prove it's your account" },
  { title: "Confirm", body: "Review and agree" },
  { title: "Received", body: "Get a reference number" },
  { title: "Completed", body: "We email you when done" },
] as const;

/** An illustration of a request part-way through, not a live status. */
const SAMPLE_STATUS = [
  { label: "Verified", state: "done" },
  { label: "Accepted · sign-in disabled", state: "done" },
  { label: "Processing", state: "current" },
  { label: "Completed", state: "todo" },
] as const;

export default function RequestPath() {
  return (
    <section className="bg-[#F6F8F9]">
      <div className="mx-auto grid max-w-[1232px] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_440px] lg:px-8">
        <div>
          <h2 className="text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">Every request follows the same path</h2>
          <p className="mt-3 text-lg text-slate-600">Whether you start in the app or on the web, it&apos;s one process.</p>

          <ol className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-5">
            {STEPS.map(({ title, body }, i) => {
              const last = i === STEPS.length - 1;
              return (
                <li key={title}>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl font-bold ${
                      last ? "bg-[#0B6475] text-white" : "bg-[#EAF6F7] text-[#0B6475]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-bold text-[#0A3A46]">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{body}</p>
                </li>
              );
            })}
          </ol>

          <Link
            href={DELETE_LINKS.form}
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#0B6475] px-6 py-4 font-semibold text-white transition-colors hover:bg-[#0D7488]"
          >
            <Lock className="h-4 w-4" aria-hidden /> Start your request
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-[#2D86B0] px-7 pb-7 pt-[146px]">
          <Image
            src="/delete-account/request-status-dog.webp"
            alt=""
            width={440}
            height={150}
            sizes="440px"
            className="absolute inset-x-0 top-0 h-[150px] w-full object-cover"
          />
          <div className="relative rounded-2xl bg-white p-6 shadow-lg">
            <span className="inline-block rounded-full bg-[#EAF6F7] px-3 py-1 text-xs font-medium text-[#0A3A46]">
              Request status
            </span>
            <p className="mt-3 text-lg font-bold text-[#0A3A46]">Reference [Opaque reference]</p>
            <ul className="mt-3 divide-y divide-slate-200 border-t border-slate-200">
              {SAMPLE_STATUS.map(({ label, state }, i) => (
                <li key={label} className="flex items-center gap-3 py-3">
                  {state === "done" ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B6475]">
                      <Check className="h-3.5 w-3.5 text-white" aria-hidden />
                    </span>
                  ) : (
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                        state === "current" ? "border-2 border-[#0B6475] text-[#0B6475]" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {i + 1}
                    </span>
                  )}
                  <span
                    className={
                      state === "current"
                        ? "font-bold text-[#0A3A46]"
                        : state === "done"
                          ? "text-[#0A3A46]"
                          : "text-slate-500"
                    }
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
