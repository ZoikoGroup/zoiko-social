import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Headphones } from "lucide-react";
import { DELETE_LINKS } from "../links";

export default function CantAccessCta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1232px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#083A47]">
          {/* Photo fades into the panel colour on its left edge. */}
          <div className="absolute inset-y-0 right-0 hidden w-[42%] md:block">
            <Image
              src="/delete-account/cta-email-phone-help.webp"
              alt=""
              fill
              sizes="520px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#083A47] via-[#083A47]/40 to-transparent" />
          </div>

          <div className="relative max-w-[560px] px-8 py-14 sm:px-14">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <Headphones className="h-5 w-5 text-white" aria-hidden />
            </span>
            <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">Can&apos;t access your email or phone?</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              Our support team can verify it&apos;s you another way. We&apos;ll never ask for your password or payment
              details.
            </p>
            <Link
              href={DELETE_LINKS.contactSupport}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get help with account deletion <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
