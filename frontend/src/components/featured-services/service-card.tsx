import Image from "next/image";
import Link from "next/link";

import type { ServiceCardProps } from "./featured-services.types";

/**
 * The card is the service photo, darkened top and bottom so the white text holds. Hover (or
 * keyboard focus) eases the photo back to its natural scale. The heading link is stretched over
 * the whole card, so the card is one click target with a short accessible name.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  const { title, name, description, duration, href, imageSrc } = service;

  return (
    <article className="group relative isolate flex aspect-[5/6] flex-col overflow-hidden rounded-xl bg-brand-background p-5 text-brand-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-black sm:p-[26px]">
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, 85vw"
        className="-z-10 scale-105 object-cover transition duration-700 ease-out group-focus-within:scale-100 group-hover:scale-100 motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-brand-black/40 via-brand-black/10 to-brand-black/70"
      />

      <p className="text-[56px] leading-[0.9] tracking-[-0.05em] lowercase sm:text-[64px] xl:text-[80px]">
        {title}
      </p>

      <div className="flex-1" />

      <div className="flex items-baseline justify-between gap-4 text-sm uppercase sm:text-[15px]">
        <h3>
          <Link href={href} className="outline-none after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <p className="shrink-0">{duration}</p>
      </div>
      <p className="mt-0.5 text-[13px] sm:text-sm">{description}</p>
    </article>
  );
}
