import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MessageCircle, Minus, Plus } from "lucide-react";
import { DELETE_LINKS } from "../links";

const FAQS = [
  {
    q: "Do I need the app to delete my account?",
    a: "No. You can request deletion from any browser on this page, even if you've uninstalled the app. You can also go to Settings › Account › Delete account in the app.",
  },
  {
    q: "What gets deleted?",
    a: "Your profile, posts, media, messages, community memberships, listings and other personal data linked to your account. Limited records needed for legal, security or fraud-prevention reasons may be kept, as described in our Privacy Policy.",
  },
  {
    q: "How long does deletion take?",
    a: "Once your request is verified, we process it and email you when it's complete. Deletion is completed within [approved period].",
  },
  {
    q: "Will this cancel my Premium subscription?",
    a: "Renewals managed by Zoiko Social are cancelled where supported. If you subscribed through Google Play, cancel it in Google Play as well. Deleting your account doesn't stop charges there.",
  },
  {
    q: "I signed up with Google or Apple. How do I verify?",
    a: "Enter the email address linked to your Google or Apple sign-in. If you used Apple's Hide My Email, enter the relay address, or sign in with Apple and go to Settings › Account › Delete account.",
  },
] as const;

export default function DeletionFaq() {
  return (
    <section className="bg-[#F6F8F9]">
      <div className="mx-auto grid max-w-[1232px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[490px_1fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">Account deletion questions</h2>
          <div className="relative mt-8 aspect-[490/327] overflow-hidden rounded-3xl">
            <Image
              src="/delete-account/faq-laptop-typing.webp"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
            <Link
              href={DELETE_LINKS.contactSupport}
              className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-md"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF6F7]">
                <MessageCircle className="h-4 w-4 text-[#0B6475]" aria-hidden />
              </span>
              <span className="flex-1 font-semibold text-[#0A3A46] underline underline-offset-2">
                Still stuck? Contact support
              </span>
              <ChevronRight className="h-4 w-4 text-[#0A3A46]" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="divide-y divide-slate-200 border-b border-slate-200">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} name="delete-account-faq" open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-bold text-[#0A3A46]">{q}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                  <Plus className="h-4 w-4 text-[#0A3A46] group-open:hidden" aria-hidden />
                  <Minus className="hidden h-4 w-4 text-[#0A3A46] group-open:block" aria-hidden />
                </span>
              </summary>
              <p className="-mt-1 max-w-[600px] pb-6 leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
