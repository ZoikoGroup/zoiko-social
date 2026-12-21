import Image from "next/image";
import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

export type ImageCardProps = {
  image: string;
  imageHeight: string;
  icon: LucideIcon;
  title: string;
  body: string;
  linkLabel: string;
  href: string;
};

/** Photo on top, icon tile overlapping its bottom edge, then title, text and a link. */
export default function ImageCard({ image, imageHeight, icon: Icon, title, body, linkLabel, href }: ImageCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className={`relative ${imageHeight}`}>
        <Image src={image} alt="" fill sizes="(max-width: 768px) 100vw, 392px" className="object-cover" />
      </div>
      <div className="relative flex flex-1 flex-col px-6 pb-8 pt-12">
        <span className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white">
          <Icon className="h-5 w-5 text-[#0B6475]" aria-hidden />
        </span>
        <h3 className="text-xl font-bold text-[#0A3A46]">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-slate-600">{body}</p>
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1 font-bold text-[#0B6475] hover:underline"
        >
          {linkLabel} <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
