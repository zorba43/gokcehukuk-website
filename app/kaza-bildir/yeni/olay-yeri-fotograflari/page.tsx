import type { Metadata } from "next";
import Link from "next/link";
import StepIndicator from "@/components/StepIndicator";
import OlayYeriFotograflarForm from "@/components/OlayYeriFotograflarForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Kaza Bildir · Olay Yeri Fotoğrafları — Gökçe Hukuk Bürosu",
  description:
    "Kaza bildiriminin dördüncü adımı: olay yeri fotoğrafları ve varsa ifade, sağlık raporu ve diğer evraklar.",
};

export default function KazaBildirStep4() {
  return (
    <div className="min-h-screen bg-mist">
      <SiteHeader />

      {/* ============================= İÇERİK ========================== */}
      <main className="mx-auto w-full max-w-[480px] px-5 py-10 sm:py-14">
        <StepIndicator current={4} />

        <div className="mt-10 rounded-card border border-line bg-paper p-6 sm:p-8">
          <h1 className="font-serif text-2xl font-medium text-navy sm:text-[1.75rem]">
            Olay yeri fotoğraflarını ekleyin
          </h1>
          <p className="mt-2 text-sm text-slate">
            Elinizde varsa aracın ve kaza yerinin fotoğraflarını ekleyin — en
            fazla 20 fotoğraf.
          </p>

          <OlayYeriFotograflarForm />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/kaza-bildir/yeni/kaza-raporu"
            className="text-sm text-slate transition-colors duration-150 ease-out hover:text-navy"
          >
            ← Önceki adım
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
