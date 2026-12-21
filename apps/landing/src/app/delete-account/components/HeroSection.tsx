import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Monitor, ShieldCheck, type LucideIcon } from "lucide-react";
import { DELETE_LINKS } from "../links";

const CHIPS: ReadonlyArray<{ label: string; icon: LucideIcon; href?: string }> = [
  { label: "No app needed", icon: Monitor },
  { label: "Verified & secure", icon: ShieldCheck },
  { label: "Get help", icon: MessageCircle, href: DELETE_LINKS.contactSupport },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 60% 70% at 100% 100%, #C9731F 0%, rgba(201,115,31,0) 70%), radial-gradient(ellipse 70% 80% at 75% 0%, #0B5B69 0%, rgba(11,91,105,0) 70%), linear-gradient(100deg, #0A2730 0%, #0B3A45 55%, #2E5A52 100%)",
      }}
    >
      <div className="mx-auto grid max-w-[1232px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Delete your Zoiko Social account
          </h1>
          <p className="mt-6 max-w-[500px] text-lg leading-relaxed text-white/85">
            Request permanent deletion of your account and associated personal data. You don&apos;t
            need the app installed.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {CHIPS.map(({ label, icon: Icon, href }) => {
              const content = (
                <>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
                    <Icon className="h-4 w-4 text-[#0A3A46]" aria-hidden />
                  </span>
                  {label}
                </>
              );
              const className =
                "inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 py-2 pl-2 pr-5 text-sm font-medium text-white backdrop-blur-sm";
              return (
                <li key={label}>
                  {href ? (
                    <Link href={href} className={`${className} transition-colors hover:bg-white/20`}>
                      {content}
                    </Link>
                  ) : (
                    <span className={className}>{content}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[532/388] w-full max-w-[532px] overflow-hidden rounded-3xl border border-white/40 shadow-2xl">
          <Image
            src="/delete-account/hero-laptop-typing.webp"
            alt="Hands typing on a laptop keyboard"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 532px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
