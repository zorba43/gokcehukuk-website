import type { Metadata } from "next";
import Link from "next/link";
import StepIndicator from "@/components/StepIndicator";
import TamamlaForm from "@/components/TamamlaForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Kaza Bildir · Tamamla — Gökçe Hukuk Bürosu",
  description: "Kaza bildiriminin son adımı: bize nasıl ulaştığınızı belirtin.",
};

export default function KazaBildirStep5() {
  return (
    <div className="min-h-screen bg-mist">
      <SiteHeader />

      {/* ============================= İÇERİK ========================== */}
      <main className="mx-auto w-full max-w-[480px] px-5 py-10 sm:py-14">
        <StepIndicator current={5} />

        <div className="mt-10 rounded-card border border-line bg-paper p-6 sm:p-8">
          <h1 className="font-serif text-2xl font-medium text-navy sm:text-[1.75rem]">
            Son bir soru
          </h1>
          <p className="mt-2 text-sm text-slate">
            Bildiriminizi tamamlamadan önce, bizden başlıca taleplerinizi ve
            bize nasıl ulaştığınızı öğrenmek isteriz.
          </p>

          <TamamlaForm />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/kaza-bildir/yeni/olay-yeri-fotograflari"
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
