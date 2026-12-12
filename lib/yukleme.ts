import { upload } from "@vercel/blob/client";

/**
 * Tarayıcıdan Vercel Blob'a dayanıklı dosya yükleme.
 *
 * Mobil bağlantıda onlarca büyük dosyayı aynı anda göndermek bağlantıyı
 * tıkıyor ve kopan bir yükleme hata vermeden sonsuza kadar asılı kalıyordu
 * (form "Gönderiliyor…" ekranında takılıyordu). Bu yüzden:
 *  - aynı anda en fazla ESZAMANLI dosya yüklenir,
 *  - büyük dosyalar parça parça (multipart) gönderilir,
 *  - TAKILMA_MS boyunca hiç ilerlemeyen yükleme iptal edilip yeniden denenir,
 *  - istenirse belge fotoğrafları yüklemeden önce küçültülür.
 */

const ESZAMANLI = 3;
const TAKILMA_MS = 45_000;
const DENEME_SAYISI = 3;
const MULTIPART_ESIGI = 5 * 1024 * 1024;

const KUCULTME_ESIGI = 1.5 * 1024 * 1024;
const MAKS_KENAR = 2400;
const JPEG_KALITESI = 0.85;

export type YuklemeIsi = {
  file: File;
  /** Son dosya adından (küçültme uzantıyı .jpg yapabilir) Blob yolunu üretir. */
  yol: (dosyaAdi: string) => string;
  /**
   * true ise fotoğraf yüklemeden önce küçültülür. Olay yeri fotoğrafları için
   * kapalı tutulur: küçültme EXIF bilgisini (çekim tarihi, konum) siler,
   * bunlar delil niteliği taşıyabilir.
   */
  kucult?: boolean;
};

export type YuklemeIlerlemesi = { tamamlanan: number; toplam: number; yuzde: number };

export class YuklemeHatasi extends Error {}

/** Fotoğrafı en uzun kenarı MAKS_KENAR olacak şekilde JPEG'e çevirir; olmazsa aslını döner. */
async function fotografiKucult(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif" || file.size < KUCULTME_ESIGI) {
    return file;
  }
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const oran = Math.min(1, MAKS_KENAR / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * oran);
    canvas.height = Math.round(bitmap.height * oran);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", JPEG_KALITESI),
    );
    if (!blob || blob.size >= file.size) return file;

    const ad = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], ad, { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    // Tarayıcı bu biçimi çözemiyorsa (ör. bazı Android'lerde HEIC) aslını yükle.
    return file;
  }
}

/** Tek dosyayı yükler; TAKILMA_MS boyunca ilerlemezse iptal edip yeniden dener. */
async function tekDosyaYukle(
  file: File,
  pathname: string,
  ilerleme: (oran: number) => void,
): Promise<string> {
  let sonHata: unknown;

  for (let deneme = 1; deneme <= DENEME_SAYISI; deneme++) {
    const controller = new AbortController();
    let zamanlayici = setTimeout(() => controller.abort(), TAKILMA_MS);
    const kur = () => {
      clearTimeout(zamanlayici);
      zamanlayici = setTimeout(() => controller.abort(), TAKILMA_MS);
    };

    try {
      const blob = await upload(pathname, file, {
        access: "public",
        handleUploadUrl: "/api/blob-upload",
        multipart: file.size > MULTIPART_ESIGI,
        abortSignal: controller.signal,
        onUploadProgress: ({ loaded, total }) => {
          kur();
          ilerleme(total > 0 ? loaded / total : 0);
        },
      });
      ilerleme(1);
      return blob.url;
    } catch (err) {
      sonHata = err;
      ilerleme(0);
      if (deneme < DENEME_SAYISI) await new Promise((r) => setTimeout(r, 1500 * deneme));
    } finally {
      clearTimeout(zamanlayici);
    }
  }

  console.error("Dosya yüklenemedi:", file.name, sonHata);
  throw new YuklemeHatasi(
    `"${file.name}" yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.`,
  );
}

/**
 * İşleri sınırlı eşzamanlılıkla yükler; URL'leri işlerle aynı sırada döner.
 * İlerleme, her dosyanın yüklenen oranının ortalamasıdır.
 */
export async function dosyalariYukle(
  isler: YuklemeIsi[],
  onIlerleme?: (p: YuklemeIlerlemesi) => void,
): Promise<string[]> {
  const toplam = isler.length;
  const oranlar = new Array<number>(toplam).fill(0);
  const sonuclar = new Array<string>(toplam);
  let tamamlanan = 0;

  const bildir = () =>
    onIlerleme?.({
      tamamlanan,
      toplam,
      yuzde: toplam === 0 ? 100 : Math.round((oranlar.reduce((a, b) => a + b, 0) / toplam) * 100),
    });
  bildir();

  let siradaki = 0;
  async function isci() {
    while (siradaki < toplam) {
      const i = siradaki++;
      const is = isler[i];
      const dosya = is.kucult ? await fotografiKucult(is.file) : is.file;
      try {
        sonuclar[i] = await tekDosyaYukle(dosya, is.yol(dosya.name), (oran) => {
          oranlar[i] = oran;
          bildir();
        });
      } catch (err) {
        siradaki = toplam; // bir dosya kesin başarısızsa kalanları başlatma
        throw err;
      }
      tamamlanan++;
      bildir();
    }
  }

  await Promise.all(Array.from({ length: Math.min(ESZAMANLI, toplam) }, isci));
  return sonuclar;
}
