import Link from "next/link";
import { Database, Image as ImageIcon, MessageCircle, Star, Store, User, Users, type LucideIcon } from "lucide-react";
import { DELETE_LINKS } from "../links";

const TYPES: ReadonlyArray<{ icon: LucideIcon; title: string; body: string }> = [
  {
    icon: User,
    title: "Profile and sign-in",
    body: "Your profile, contact details, password, linked Google or Apple sign-in, devices and settings. Sign-in stops as soon as your request is accepted.",
  },
  {
    icon: ImageIcon,
    title: "Posts and connections",
    body: "Posts, comments, stories, reels, photos and videos, likes, saves, followers and following. Also removed from search results.",
  },
  {
    icon: MessageCircle,
    title: "Messages and calls",
    body: "Your messages and account details are removed from our service. Copies held by the people you messaged may remain. [Privacy to confirm wording]",
  },
  {
    icon: Users,
    title: "Communities and events",
    body: "Memberships and RSVPs are removed. If you're the only admin of a community, you can hand it over to another member first.",
  },
  {
    icon: Store,
    title: "Market and adoption",
    body: "Your listings and applications are withdrawn. We'll contact you about any open bookings or safety reports.",
  },
  {
    icon: Star,
    title: "Premium and purchases",
    body: "Renewals managed by Zoiko Social are cancelled where supported. Required payment and tax records are kept for [approved period].",
  },
];

export default function DataTypes() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1232px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">What happens to each type of data</h2>
            <p className="mt-3 text-lg text-slate-600">
              Deletion covers everything linked to your account, not just your profile.
            </p>
          </div>
          <Link
            href={DELETE_LINKS.privacyPolicy}
            className="shrink-0 self-start rounded-xl border-2 border-[#0A3A46] px-5 py-3 font-bold text-[#0A3A46] transition-colors hover:bg-[#0A3A46] hover:text-white sm:self-auto"
          >
            Read the Privacy Policy
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TYPES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-3xl border border-slate-200 bg-white p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF6F7]">
                <Icon className="h-5 w-5 text-[#0B6475]" aria-hidden />
              </span>
              <h3 className="mt-6 text-xl font-bold text-[#0A3A46]">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex gap-4 rounded-2xl bg-[#F6F8F9] px-6 py-5">
          <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6475]" aria-hidden />
          <p className="leading-relaxed text-slate-600">
            <strong className="font-bold text-[#0A3A46]">Backups:</strong> your data is removed from our active systems
            first. Secure backups are kept separately and expire within{" "}
            <strong className="font-bold text-[#0A3A46]">[approved period]</strong>. They&apos;re never used to bring
            back a deleted account.
          </p>
        </div>
      </div>
    </section>
  );
}
