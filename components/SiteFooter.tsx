/**
 * Gökçe Hukuk kurumsal footer'ı (public/index.html) — Kazabildir sayfaları
 * için. İletişim bilgileri eski Kazabildir sitesindeki gerçek bilgilerdir.
 */
const PHONE_DISPLAY = "+90 (533) 427 55 73";
const PHONE_HREF = "tel:+905334275573";
const EMAIL = "gokcehukuk07@gmail.com";
const ADRES =
  "Elmalı, 1. Sk. Karabayır İş Merkezi No:17, Ofis 62-63-64, 07040 Muratpaşa/Antalya";

export default function SiteFooter() {
  return (
    <footer className="bg-navy-deep px-5 pb-8 pt-16 text-mist/80 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-trimmed.png" alt="Gökçe Hukuk Danışmanlık" className="mb-4 h-16 w-auto" />
          <p className="text-sm leading-relaxed text-mist/60">
            Antalya merkezli, güvenilir hukuk danışmanlığı.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Kurumsal
          </h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/biz-kimiz" className="text-mist/70 transition-colors hover:text-gold">Biz Kimiz</a></li>
            <li><a href="/#hizmetler" className="text-mist/70 transition-colors hover:text-gold">Hizmet Alanlarımız</a></li>
            <li><a href="/kazabildir" className="text-mist/70 transition-colors hover:text-gold">Kazabildir</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            İletişim
          </h4>
          <ul className="space-y-2 text-sm text-mist/70">
            <li>{ADRES}</li>
            <li><a href={PHONE_HREF} className="transition-colors hover:text-gold">{PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="transition-colors hover:text-gold">{EMAIL}</a></li>
            <li>Pazartesi – Cuma: 10:00 – 18:00</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-mist/40 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Gökçe Hukuk Danışmanlık. Tüm hakları saklıdır.</p>
        <p>Kazabildir bir Gökçe Hukuk Danışmanlık girişimidir.</p>
      </div>
    </footer>
  );
}
