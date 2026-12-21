import { Accessibility, MessageCircle, Shield } from "lucide-react";
import ImageCard, { type ImageCardProps } from "./ImageCard";
import { DELETE_LINKS } from "../links";

const CARDS: ReadonlyArray<Omit<ImageCardProps, "imageHeight">> = [
  {
    image: "/delete-account/help-contact-us.webp",
    icon: MessageCircle,
    title: "Contact Us",
    body: "Reach support when a guide doesn't solve it.",
    linkLabel: "Contact support",
    href: DELETE_LINKS.contactSupport,
  },
  {
    image: "/delete-account/help-accessibility.webp",
    icon: Accessibility,
    title: "Accessibility Support",
    body: "Specialist help using Zoiko Social your way.",
    linkLabel: "Get accessibility help",
    href: DELETE_LINKS.accessibility,
  },
  {
    image: "/delete-account/help-privacy-safety.webp",
    icon: Shield,
    title: "Privacy and safety",
    body: "Control who sees what, and report concerns.",
    linkLabel: "Browse guides",
    href: DELETE_LINKS.privacyGuides,
  },
];

export default function GetHelp() {
  return (
    <section id="get-help" className="bg-[#F6F8F9]">
      <div className="mx-auto max-w-[1232px] px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-[#0A3A46] sm:text-4xl">Get the right kind of help</h2>
        <p className="mt-3 text-lg text-slate-600">Each team owns its own answers.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CARDS.map((card) => (
            <ImageCard key={card.title} {...card} imageHeight="h-[170px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
