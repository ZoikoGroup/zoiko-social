import Link from "next/link";
import { Bell, ChevronLeft, ChevronRight, CreditCard, Download, Lock, Trash2, User, type LucideIcon } from "lucide-react";
import { DELETE_LINKS } from "../links";

type Row = { icon: LucideIcon; label: string; danger?: boolean };

const MENU: ReadonlyArray<{ heading: string; rows: Row[] }> = [
  {
    heading: "Account settings",
    rows: [
      { icon: User, label: "Personal details" },
      { icon: Lock, label: "Password and security" },
      { icon: Bell, label: "Notifications" },
      { icon: CreditCard, label: "Subscriptions" },
    ],
  },
  {
    heading: "Data",
    rows: [
      { icon: Download, label: "Download your data" },
      { icon: Trash2, label: "Delete account", danger: true },
    ],
  },
];

const STEPS = [
  { title: "Open Settings", body: "From your profile in the Zoiko Social app." },
  { title: "Go to Account", body: "Choose Account from the Settings list." },
  { title: "Tap Delete account", body: "You'll find it under Data." },
  { title: "Verify and confirm", body: "The same steps as this page, with the same reference number at the end." },
] as const;

/** Index of the step the phone mockup is showing. */
const HIGHLIGHTED_STEP = 2;

export default function DeleteInApp() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1232px] items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[320px_1fr] lg:gap-16 lg:px-8">
        <PhoneMockup />

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#0B6475]">In the Zoiko Social app</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">Prefer to delete from the app?</h2>
          <p className="mt-3 text-lg text-slate-600">
            Go to Settings › Account › Delete account. It starts the same request.
          </p>

          <ol className="mt-8 space-y-6">
            {STEPS.map(({ title, body }, i) => {
              const active = i === HIGHLIGHTED_STEP;
              return (
                <li key={title} className="flex gap-4">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      active ? "bg-[#0B6475] text-white" : "bg-[#EAF6F7] text-[#0B6475]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#0A3A46]">{title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{body}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-8 text-sm text-slate-600">
            Uninstalled the app? You don&apos;t need it.{" "}
            <Link href={DELETE_LINKS.form} className="font-bold text-[#0B6475] underline underline-offset-2">
              Use the form on this page
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <div
      aria-hidden
      className="mx-auto w-full max-w-[320px] rounded-[44px] bg-[#0F1B2D] p-2.5 shadow-[0_30px_50px_-20px_rgba(15,27,45,0.45)]"
    >
      <div className="overflow-hidden rounded-[36px] bg-[#F6F8F9] pb-16">
        <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-5 pb-4 pt-6">
          <ChevronLeft className="h-4 w-4 text-[#0A3A46]" />
          <span className="text-lg font-bold text-[#0A3A46]">Account</span>
        </div>
        {MENU.map(({ heading, rows }) => (
          <div key={heading}>
            <p className="px-4 pb-2 pt-5 text-xs font-bold uppercase tracking-wider text-slate-500">{heading}</p>
            <ul className="divide-y divide-slate-100 bg-white">
              {rows.map(({ icon: Icon, label, danger }) => (
                <li
                  key={label}
                  className={`flex items-center gap-3 px-4 py-3.5 text-[15px] font-medium ${
                    danger ? "bg-red-50 text-red-700" : "text-[#0A3A46]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="flex-1">{label}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
