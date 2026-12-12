import type { Metadata } from "next";
import Link from "next/link";
import StepIndicator from "@/components/StepIndicator";
import KisiselBilgiForm from "@/components/KisiselBilgiForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Kaza Bildir · Bilgileriniz — Gökçe Hukuk Bürosu",
  description:
    "Kaza bildiriminin ilk adımı: size ulaşabilmemiz için gerekli temel bilgiler.",
};

export default function KazaBildirStep1() {
  return (
    <div className="min-h-screen bg-mist">
      <SiteHeader />

      {/* ============================= İÇERİK ========================== */}
      <main className="mx-auto w-full max-w-[480px] px-5 py-10 sm:py-14">
        <StepIndicator current={1} />

        <div className="mt-10 rounded-card border border-line bg-paper p-6 sm:p-8">
          <h1 className="font-serif text-2xl font-medium text-navy sm:text-[1.75rem]">
            Bilgilerinizi paylaşın
          </h1>
          <p className="mt-2 text-sm text-slate">
            Size ulaşabilmemiz için gerekli temel bilgiler.
          </p>

          <KisiselBilgiForm />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/kaza-bildir"
            className="text-sm text-slate transition-colors duration-150 ease-out hover:text-navy"
          >
            ← Geri dön
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
