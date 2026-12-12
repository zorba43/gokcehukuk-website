import type { Metadata } from "next";
import Link from "next/link";
import StepIndicator from "@/components/StepIndicator";
import RuhsatEhliyetForm from "@/components/RuhsatEhliyetForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Kaza Bildir · Ruhsat ve Ehliyet Bilgileri — Gökçe Hukuk Bürosu",
  description:
    "Kaza bildiriminin ikinci adımı: kendi araç ruhsatınız ve ehliyetiniz, varsa karşı tarafın belgeleri.",
};

export default function KazaBildirStep2() {
  return (
    <div className="min-h-screen bg-mist">
      <SiteHeader />

      {/* ============================= İÇERİK ========================== */}
      <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
        <StepIndicator current={2} />

        <div className="mt-10 rounded-card border border-line bg-paper p-6 sm:p-8">
          <h1 className="font-serif text-2xl font-medium text-navy sm:text-[1.75rem]">
            Ruhsat ve Ehliyet Bilgileri
          </h1>
          <p className="mt-2 text-sm text-slate">
            Kendi araç ruhsatınızı ve ehliyetinizi, varsa karşı tarafın
            belgelerini de ekleyin.
          </p>

          <RuhsatEhliyetForm />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/kaza-bildir/yeni"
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
