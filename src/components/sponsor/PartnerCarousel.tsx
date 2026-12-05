"use client";

// Endless strip of organisations, logo + name, for the sponsor page. It scrolls
// on its own (slower the longer the list, so each name stays readable) and
// pauses on hover, keyboard focus or the Pause button. With reduced motion it
// becomes a still row you can swipe or scroll. The list is rendered twice and
// the track slides by half its width, so the loop never shows a seam; the copy
// is hidden from screen readers. Styles live under .partner-carousel in
// globals.css.

import Image from "next/image";
import { useState, type CSSProperties } from "react";

export type Partner = {
  name: string;
  /** Path under /public, e.g. "/img/partners/telstra.svg". Shown white. */
  logo?: string;
};

const SECONDS_PER_PARTNER = 3;

function PartnerChip({ partner }: { partner: Partner }) {
  return (
    <div className="flex h-16 items-center gap-3 rounded-xl border border-white/15 bg-[#1A1A1E] px-5 transition-colors duration-300 hover:border-[#DC003B]/60">
      {partner.logo && (
        <Image
          src={partner.logo}
          alt=""
          width={112}
          height={28}
          className="h-7 w-auto max-w-28 object-contain brightness-0 invert"
        />
      )}
      <span className="whitespace-nowrap font-offbit text-lg font-bold text-white/85 md:text-xl">
        {partner.name}
      </span>
    </div>
  );
}

export default function PartnerCarousel({ label, partners }: { label: string; partners: Partner[] }) {
  const [paused, setPaused] = useState(false);
  const trackStyle = { "--partner-duration": `${partners.length * SECONDS_PER_PARTNER}s` } as CSSProperties;

  return (
    <div className="partner-carousel flex flex-col gap-6" data-paused={paused || undefined}>
      <div className="flex items-center justify-between gap-4">
        <p className="font-offbit font-bold text-white/50 tracking-[0.2em] uppercase text-sm">{label}</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="partner-carousel__toggle font-offbit font-bold text-xs tracking-[0.2em] uppercase text-white/60 hover:text-white border border-white/20 hover:border-white/50 rounded-full px-4 py-1.5 transition-colors"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="partner-carousel__viewport" role="region" aria-label={label}>
        <ul className="partner-carousel__track" style={trackStyle}>
          {partners.map((partner) => (
            <li key={partner.name}>
              <PartnerChip partner={partner} />
            </li>
          ))}
          {partners.map((partner) => (
            <li key={`${partner.name}-copy`} className="partner-carousel__copy" aria-hidden="true">
              <PartnerChip partner={partner} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
