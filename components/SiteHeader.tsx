"use client";

import { useEffect, useState } from "react";

/**
 * Gökçe Hukuk kurumsal sitesinin (public/index.html) header'ının Kazabildir
 * sayfalarındaki karşılığı. Kurumsal sayfalar düz HTML olduğu için bu
 * linkler next/link değil, düz <a> — tam sayfa geçişi yapılır.
 */
const NAV = [
  { href: "/biz-kimiz", label: "Biz Kimiz" },
  { href: "/#ekibimiz", label: "Ekibimiz" },
  { href: "/#hizmetler", label: "Ne Yapıyoruz" },
  { href: "/#basinda-biz", label: "Basında Biz" },
  { href: "/kazabildir", label: "Kazabildir" },
  { href: "/#iletisim", label: "İletişim" },
];

export default function SiteHeader() {
  const [acik, setAcik] = useState(false);

  useEffect(() => {
    if (!acik) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAcik(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [acik]);

  return (
    <header className="sticky top-0 z-50 bg-navy-deep text-mist shadow-[0_2px_16px_rgba(0,0,0,0.18)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <a href="/" className="flex items-center gap-3" aria-label="Gökçe Hukuk — ana sayfa">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-icon-only.png" alt="" className="h-10 w-auto lg:h-11" />
          <span className="block font-serif text-lg font-semibold leading-tight tracking-[1.2px] text-mist lg:text-xl">
            GÖKÇE HUKUK
            <span className="mt-0.5 block font-sans text-[9.5px] font-medium tracking-[2px] text-gold">
              DANIŞMANLIK BÜROSU
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 text-sm font-medium lg:flex">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={
                l.href === "/kazabildir"
                  ? "text-gold"
                  : "text-mist/85 transition-colors hover:text-gold"
              }
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/#iletisim"
          className="hidden items-center rounded-full border border-gold px-5 py-2.5 text-sm font-medium tracking-wide text-gold transition-colors hover:bg-gold hover:text-navy-deep lg:inline-flex"
        >
          Ücretsiz Ön Görüşme
        </a>

        <button
          type="button"
          onClick={() => setAcik((v) => !v)}
          aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={acik}
          aria-controls="site-mobil-menu"
          className="flex h-10 w-10 items-center justify-center text-mist lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            {acik ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M10 17h10" />}
          </svg>
        </button>
      </div>

      {acik && (
        <nav id="site-mobil-menu" className="flex flex-col gap-1 px-5 pb-8 pt-2 font-medium lg:hidden">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setAcik(false)}
              className="flex min-h-[44px] items-center border-b border-white/10 text-mist/90"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#iletisim"
            className="mt-4 inline-flex items-center justify-center rounded-full border border-gold px-5 py-3 text-sm text-gold"
          >
            Ücretsiz Ön Görüşme
          </a>
        </nav>
      )}
    </header>
  );
}
