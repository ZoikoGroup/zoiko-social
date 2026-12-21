import { CreditCard, Download, ShieldCheck } from "lucide-react";
import ImageCard, { type ImageCardProps } from "./ImageCard";
import { DELETE_LINKS } from "../links";

const CARDS: ReadonlyArray<Omit<ImageCardProps, "imageHeight">> = [
  {
    image: "/delete-account/before-download-data.webp",
    icon: Download,
    title: "Download your data",
    body: "Save a copy of your posts, photos and profile before they're removed.",
    linkLabel: "Request a copy",
    href: DELETE_LINKS.dataCopy,
  },
  {
    image: "/delete-account/before-manage-subscriptions.webp",
    icon: CreditCard,
    title: "Manage subscriptions",
    body: "Premium bought through Google Play is cancelled in Google Play, not here.",
    linkLabel: "Review subscriptions",
    href: DELETE_LINKS.billingSettings,
  },
  {
    image: "/delete-account/before-privacy-records.webp",
    icon: ShieldCheck,
    title: "Read what we keep",
    body: "Our Privacy Policy lists the limited records we retain, and for how long.",
    linkLabel: "View Privacy Policy",
    href: DELETE_LINKS.privacyPolicy,
  },
];

export default function BeforeYouDelete() {
  return (
    <section className="bg-[#F6F8F9]">
      <div className="mx-auto max-w-[1232px] px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">Before you delete</h2>
        <p className="mt-3 text-lg text-slate-600">Optional steps. None of them are required to submit your request.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CARDS.map((card) => (
            <ImageCard key={card.title} {...card} imageHeight="h-[202px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
