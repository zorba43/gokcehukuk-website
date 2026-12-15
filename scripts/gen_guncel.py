"""Güncel (makale / görüş) sayfalarını public/guncel/<slug>.html olarak üretir.

Yeni yazı: ITEMS listesinin BAŞINA bir kayıt ekleyin, görseli public/assets/guncel/ altına
koyun ve repo kökünden `python scripts/gen_guncel.py` çalıştırın. Header/footer şablonu
public/hizmetler/kaza.html'den alınır; sonunda scripts/seo.py otomatik çalışır.
Ana sayfadaki "Güncel" kartlarını (public/index.html #guncel) elle güncelleyin.

Blok türleri: lead (giriş/spot), p (HTML serbest), h2, quote, list [(başlık, metin)], note (dipnot).
"""
import html
import io
import os
import re
import subprocess
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public') + os.sep
tpl = io.open(ROOT + 'hizmetler/kaza.html', encoding='utf-8').read()
HEAD = tpl[:tpl.index('</header>') + len('</header>')]
TAIL = tpl[tpl.index('<!-- ============ İLETİŞİM ŞERİDİ ============ -->'):]

E = html.escape

ITEMS = [
    {
        'slug': 'finike-portakali-cografi-isaret',
        'baslik': 'Coğrafi İşaretli Ürünlerde Menşe Koruması ve Aldatıcı Tanıtımların Hukuki Sınırları: Finike Portakalı Örneği',
        'kategori': 'Sınai Mülkiyet · Tüketici Hukuku',
        'yazar': 'Av. Gökhan Gökçe',
        'tarih': '15 Aralık 2026',
        'gorsel': 'assets/guncel/finike-portakali.jpg',
        'gorsel_dikey': True,
        'ozet': 'Raflarda "Finike Portakalı" etiketiyle satılan her ürün gerçekten Finike’de mi yetişiyor? Coğrafi işaret korumasının hukuki sınırları ve Reklam Kurulu’nun emsal kararı.',
        'blocks': [
            ('lead', 'Raflarda "Finike Portakalı" etiketiyle satılan her ürün gerçekten Finike’de mi yetişiyor? Coğrafi işaret korumasının hukuki sınırlarını, tüketiciyi yanıltan ticari uygulamalara karşı Reklam Kurulu’nun emsal kararını ve hem üreticilerin hem de satıcıların bilmesi gereken kritik kuralları inceliyoruz.'),
            ('h2', 'Coğrafi İşaret Sadece Bir İsim Değil, Hukuki Bir Güvencedir'),
            ('p', 'Türkiye’nin tarımsal ve kültürel mirasının en değerli parçalarından biri olan Finike Portakalı, Türk Patent ve Marka Kurumu (TÜRKPATENT) sicilinde <strong>106 tescil numarası</strong> ve <strong>26.12.2008 tescil tarihi</strong> ile "Menşe Adı" statüsünde koruma altındadır. Tescil hakkı Sınırlı Sorumlu Finike Tarımsal Kalkınma Kooperatifi adına kayıtlı olan bu ürün, sıradan bir meyve adının ötesinde, coğrafi kökeni ve üretim standartları yasayla teminat altına alınmış bir sınai mülkiyet hakkını temsil eder.'),
            ('p', '6769 sayılı Sınai Mülkiyet Kanunu (SMK) sistematiğinde "Menşe Adı" koruması, coğrafi işaretlerin en katı koruma türüdür. Bu statüye sahip bir ürünün yalnızca adının değil; üretiminin, işlenmesinin ve karakteristik niteliklerini belirleyen tüm süreçlerin tescil belgesinde tanımlanan Finike (Antalya) coğrafi sınırları içinde gerçekleşmesi zorunludur. Dolayısıyla başka bir bölgede yetiştirilen bir narenciye ürününün, sırf tüketici nezdindeki itibarından faydalanmak amacıyla Finike Portakalı olarak sunulması hem sınai mülkiyet hukukuna hem de tüketici hukukuna açıkça aykırıdır.'),
            ('h2', 'Emsal Bir İnceleme: Reklam Kurulu’nun 2019/336 Sayılı Dosyası'),
            ('p', 'Coğrafi işaretli ürünlerin piyasadaki taklit ve yanıltıcı kullanımlarına karşı idari denetim mekanizmasının nasıl işlediğini gösteren çarpıcı örneklerden biri, Ticaret Bakanlığı Reklam Kurulu’nun 18.06.2019 tarih ve 285 sayılı toplantısında ele alınan 2019/336 sayılı dosyadır.'),
            ('p', 'Yayımlanan akademik kaynaklarda aktarılan dosya bulgularına göre; Ankara Gölbaşı’ndaki bir perakende satış noktasında "Finike Portakalı" tanıtımıyla satışa sunulan ürünlerin Hal Kayıt Sistemi (HKS) künyesinde üretim yerinin <strong>Adana</strong> olduğu tespit edilmiştir. Denetim sürecinde ilgili işletme, satışa sunduğu ürünlerin gerçekten coğrafi işaret şartnamesine uygun Finike Portakalı olduğunu kanıtlayan herhangi bir resmî belge veya izlenebilirlik kaydı ibraz edememiştir.'),
            ('quote', 'Hukuki Tespit: Reklam Kurulu değerlendirmesinde; Hal Kayıt Sistemi künyesinde üretim yeri Adana olarak görünen portakalların "Finike Portakalı" olarak tanıtılmasının tüketiciyi yanıltıcı ve aldatıcı nitelikte olduğu sonucuna varılmıştır.'),
            ('p', 'Bu karar, Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği’nin doğruluk ve dürüstlük (m. 7), ispat külfeti (m. 9), aldatıcı reklam yasağı (m. 11-12) ve haksız ticari uygulamalar (m. 28-29) hükümlerinin perakende etiketleme ve mağaza içi tanıtımlarda ne denli sıkı uygulandığını ortaya koymaktadır.'),
            ('h2', 'İdari Yaptırım ile Coğrafi İşaret Tecavüzü Arasındaki İnce Çizgi'),
            ('p', 'Kamuoyunda ve ticari hayatta sıkça karıştırılan bir husus, Reklam Kurulu kararlarının hukuki niteliğidir. İdari denetim ile özel hukuk yargılaması birbirini tamamlayan ancak farklı sonuçlar doğuran iki ayrı kulvardır:'),
            ('list', [
                ('Tüketici Hukuku ve İdari Denetim Boyutu', 'Reklam Kurulu, 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında tüketicinin aldatılmasını önlemek ve piyasa düzenini korumak amacıyla idari inceleme yapar. Kurulun verdiği durdurma ve idari para cezası kararları, Hazine\'ye gelir kaydedilen idari yaptırımlardır.'),
                ('Sınai Mülkiyet ve Tazminat Boyutu (6769 Sayılı SMK)', 'Reklam Kurulu’nun bir tanıtımı yanıltıcı bulması, tek başına hukuk mahkemesince verilmiş kesinleşmiş bir "coğrafi işaret hakkına tecavüz" hükmü yerine geçmez. Ancak tescil ettiren kooperatifin veya yetkili üreticilerin Fikri ve Sınai Haklar Hukuk Mahkemesi’nde açacağı tecavüzün tespiti, durdurulması ve maddi/manevi tazminat davalarında; Reklam Kurulu tespitleri, HKS künyesi ve raf etiketleri son derece güçlü birer delil niteliği taşır.'),
            ]),
            ('h2', 'İlgili Kurumlar, Perakendeciler ve Tüketiciler İçin Kritik Notlar'),
            ('p', 'Coğrafi işaret ekosisteminin sağlıklı işlemesi ve haksız rekabetin önlenmesi için tüm paydaşların dikkat etmesi gereken temel ilkeler şunlardır:'),
            ('list', [
                ('Perakendeciler ve Tedarik Zinciri Aktörleri İçin', 'Bir ürünü coğrafi işaret adıyla satışa sunan işletme, ispat yükümlülüğü altındadır. Üretici bahçeden son satış noktasına kadar olan fatura, sevk irsaliyesi, Hal Kayıt Sistemi künyesi ve tescil ettiren kuruluşun denetim/izlenebilirlik belgeleri eksiksiz tutulmalıdır. Künye ile raf etiketi arasındaki en ufak çelişki ağır idari yaptırımlara ve tazminat davalarına yol açabilir.'),
                ('Tescil Ettiren Kuruluşlar ve Denetim Mercileri İçin', 'TÜRKPATENT sicil kayıtlarında yer alan güncel şartname hükümleri (örneğin sicile işlenen 01.09.2026 tarih ve 228 sayılı Bülten değişikliği gibi güncel revizyonlar) düzenli olarak takip edilmeli; piyasa gözetiminde tespit edilen aykırılıklara ilişkin resmî tutanaklar, HKS kayıtları ve idari karar suretleri hukuki süreçlere esas olmak üzere arşivlenmelidir.'),
                ('Tüketiciler İçin', 'Coğrafi işaret amblemi ve menşe adı, tüketicinin belirli bir kalite ve bölgesel niteliğe duyduğu güvenin karşılığıdır. Satış noktalarındaki Hal Kayıt Sistemi künyelerinin sorgulanması, ürünün gerçek üretim yerini doğrulamanın en pratik ve güvenilir yoludur.'),
            ]),
            ('h2', 'Sonuç'),
            ('p', 'Finike Portakalı örneğinde görüldüğü üzere, coğrafi işaret koruması yalnızca üreticinin emeğini değil, aynı zamanda tüketicinin doğru bilgiye erişim hakkını da güvence altına alır. Hal Kayıt Sistemi gibi dijital izlenebilirlik araçlarının yaygınlaşmasıyla birlikte, coğrafi kökeni gerçeğe aykırı beyan eden ticari uygulamaların tespiti ve yaptırıma bağlanması artık çok daha hızlı gerçekleşmektedir. Şeffaf tedarik zinciri ve etkin denetim mekanizmaları, yerel değerlerin ulusal ve uluslararası pazarda gerçek değerini bulmasının en temel teminatıdır.'),
            ('note', 'Bu metinde yer alan hukuki değerlendirmeler, TÜRKPATENT kamuya açık sicil kayıtları ile Reklam Kurulu’nun 18.06.2019 tarih ve 2019/336 sayılı dosyasına ilişkin yayımlanmış akademik kaynak verileri esas alınarak bilgilendirme amacıyla hazırlanmıştır.'),
        ],
    },
]


def render_blocks(it):
    out = []
    for kind, val in it['blocks']:
        if kind == 'p':
            out.append(f'<p>{val}</p>')
        elif kind == 'lead':
            out.append(f'<p class="pa-lead">{E(val)}</p>')
        elif kind == 'h2':
            out.append(f'<h2>{E(val)}</h2>')
        elif kind == 'quote':
            out.append(f'<blockquote>{E(val)}</blockquote>')
        elif kind == 'note':
            out.append(f'<p class="pa-note">{E(val)}</p>')
        elif kind == 'list':
            lis = ''.join(f'<li><strong>{E(a)}:</strong> {E(b)}</li>' for a, b in val)
            out.append(f'<ul class="pa-list">{lis}</ul>')
    return '\n      '.join(out)


for it in ITEMS:
    others = [o for o in ITEMS if o is not it]
    others_section = ''
    if others:
        other_html = ''.join(
            f'<a href="/guncel/{o["slug"]}" class="pa-other"><span class="pa-other-tag">{E(o["kategori"])}</span><span class="pa-other-title">{E(o["baslik"])}</span></a>'
            for o in others)
        others_section = f'''
<!-- ============ DİĞER YAZILAR ============ -->
<section class="py-10 sm:py-14 lg:py-16 px-6 lg:px-10 bg-white">
  <div class="max-w-4xl mx-auto">
    <p class="eyebrow">Güncel</p>
    <h2 class="section-title">Diğer yazılar</h2>
    <div class="pa-others">{other_html}</div>
  </div>
</section>
'''
    head = re.sub(r'<title>.*?</title>', f'<title>{E(it["baslik"])} | Gökçe Hukuk Danışmanlık</title>', HEAD, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{E(it["ozet"])}">', head, count=1)
    fig_cls = 'pa-figure pa-figure--portrait' if it.get('gorsel_dikey') else 'pa-figure'
    body = f'''

<!-- ============ YAZI BAŞLIĞI ============ -->
<section class="pa-hero">
  <div class="pa-hero-inner">
    <nav class="sd-crumbs" aria-label="Sayfa yolu"><a href="/">Ana Sayfa</a><span>/</span><a href="/#guncel">Güncel</a><span>/</span><span aria-current="page">{E(it["kategori"])}</span></nav>
    <p class="eyebrow eyebrow--light">{E(it["kategori"])}</p>
    <h1 class="pa-title">{E(it["baslik"])}</h1>
    <p class="pa-source">{E(it["yazar"])} · {E(it["tarih"])}</p>
  </div>
</section>

<!-- ============ YAZI METNİ ============ -->
<section class="py-10 sm:py-14 lg:py-16 px-6 lg:px-10 bg-cream">
  <article class="press-article">
    <figure class="{fig_cls}"><img src="/{it["gorsel"]}" alt="{E(it["baslik"])}"></figure>
    <div class="pa-body">
      {render_blocks(it)}
    </div>
    <div class="pa-back"><a href="/#guncel">← Güncel'e dön</a></div>
  </article>
</section>
{others_section}
'''
    os.makedirs(ROOT + 'guncel', exist_ok=True)
    io.open(ROOT + f'guncel/{it["slug"]}.html', 'w', encoding='utf-8', newline='').write(head + body + TAIL)
    print('wrote', it['slug'])

subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'seo.py')], check=True)
