import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Ana sayfadaki iletişim formunun dosya ekleri. Web3Forms'un ücretsiz planı
 * ek desteklemediği için tarayıcı her dosyayı tek tek buraya gönderir; dosya
 * Vercel Blob'a yazılır ve dönen bağlantı e-posta metnine eklenir.
 *
 * Vercel fonksiyon gövdesi 4,5 MB ile sınırlı olduğundan dosya başına üst
 * sınır 4 MB. Fotoğraflar tarayıcıda gönderilmeden önce küçültülür.
 */
const MAKS_BOYUT = 4 * 1024 * 1024;
const IZINLI_TURLER = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function guvenliAd(ad: string) {
  const temiz = ad
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return (temiz || "dosya").slice(-80);
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const dosya = form.get("dosya");
  if (!(dosya instanceof File) || dosya.size === 0) {
    return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 400 });
  }
  if (dosya.size > MAKS_BOYUT) {
    return NextResponse.json(
      { error: "Dosya 4 MB'tan büyük olamaz." },
      { status: 413 },
    );
  }
  if (!IZINLI_TURLER.has(dosya.type)) {
    return NextResponse.json(
      { error: "Yalnızca fotoğraf, PDF veya Word dosyası eklenebilir." },
      { status: 415 },
    );
  }

  try {
    const ay = new Date().toISOString().slice(0, 7);
    const blob = await put(`iletisim/${ay}/${guvenliAd(dosya.name)}`, dosya, {
      access: "public",
      addRandomSuffix: true,
      contentType: dosya.type,
    });
    return NextResponse.json({ url: blob.url, ad: dosya.name });
  } catch (error) {
    console.error("İletişim formu dosya yükleme hatası:", error);
    return NextResponse.json(
      { error: "Dosya yüklenemedi, lütfen tekrar deneyin." },
      { status: 500 },
    );
  }
}
