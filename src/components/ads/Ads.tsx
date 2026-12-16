"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";
const enabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" && /^ca-pub-\d{16}$/.test(client);
const slots = {
  banner: process.env.NEXT_PUBLIC_ADSENSE_BANNER_SLOT,
  feed: process.env.NEXT_PUBLIC_ADSENSE_FEED_SLOT,
  detail: process.env.NEXT_PUBLIC_ADSENSE_DETAIL_SLOT,
};

export function AdScript() {
  return enabled ? <Script id="adsense" async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`} /> : null;
}

export function AdSlot({ placement }: { placement: keyof typeof slots }) {
  const ref = useRef<HTMLModElement>(null);
  const slot = slots[placement];
  useEffect(() => {
    if (!enabled || !slot || !ref.current) return;
    const element = ref.current;
    let requested = false;
    const observer = new ResizeObserver(([entry]) => {
      if (requested || entry.contentRect.width <= 0 || element.dataset.adsbygoogleStatus) return;
      requested = true;
      try {
        const target = window as Window & { adsbygoogle?: object[] };
        (target.adsbygoogle ||= []).push({});
      } catch { /* Ad blockers must not interrupt navigation. */ }
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [slot]);
  if (!enabled || !slot || !/^\d+$/.test(slot)) return null;
  return <aside aria-label="광고" className="my-10 border-y border-gray-200 py-5">
    <p className="mb-3 text-center text-xs text-gray-400">광고</p>
    <ins ref={ref} className="adsbygoogle" style={{ display: "block", minHeight: 100 }} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
  </aside>;
}
