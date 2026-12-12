"""Basında Biz haber sayfalarını (public/basin/<slug>.html) ve public/data/basin.json'ı üretir.

Yeni haber: ITEMS listesinin BAŞINA bir kayıt ekleyin, görseli public/assets/basin/ altına
koyun ve repo kökünden `python scripts/gen_basin.py` çalıştırın. Header/footer şablonu
public/hizmetler/kaza.html'den alınır; sonunda scripts/seo.py otomatik çalışır.
"""
import io, json, html, os, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public') + os.sep
tpl = io.open(ROOT + 'hizmetler/kaza.html', encoding='utf-8').read()
head_end = tpl.index('</header>') + len('</header>')
HEAD = tpl[:head_end]
TAIL = tpl[tpl.index('<!-- ============ İLETİŞİM ŞERİDİ ============ -->'):]

E = html.escape

ITEMS = [
    {
        'slug': 'seyit-nuri-ilgen-dava',
        'baslik': 'Seyit Nuri İlgen İçin Adalet Savaşımız Sürüyor',
        'kategori': 'Basın Açıklaması',
        'kaynak': 'Gökçe Hukuk Bürosu',
        'gorsel': 'assets/basin/seyit-nuri-ilgen-dava.jpg',
        'ozet': "Seyit Nuri İlgen'in hayatını kaybettiği olayla ilgili kamu davası açıldı; ceza yargılamasında ailesi ve kurye federasyonuyla birlikte sürecin takipçisiyiz.",
        'blocks': [
            ('p', "Motosikletli kurye camiasını yakından ilgilendiren ve <strong>Seyit Nuri İlgen</strong>'in hayatını kaybetmesiyle sonuçlanan olayla ilgili adli süreçte önemli bir aşamaya gelinmiştir. Yürütülen soruşturma neticesinde şüpheli hakkında kamu davası açılmış olup yargılama süreci başlamıştır."),
            ('p', '<strong>Antalya Motosikletli Kuryeler Derneği</strong> ve <strong>Akdeniz Motosikletli Kuryeler Federasyonu</strong> adına, olayın yaşandığı ilk andan itibaren hukuki süreci yakından takip ediyor; adaletin sağlanması ve olayın tüm yönleriyle aydınlatılması için gerekli hukuki girişimleri titizlikle sürdürüyoruz.'),
            ('p', "<strong>Gökçe Hukuk Bürosu</strong> olarak, bu süreci yalnızca hukuki bir dosya olarak değil, Seyit Nuri İlgen'in ailesinin ve geride bıraktığı evlatlarının adalet beklentisi olarak görüyoruz. Ailesinin haklarının korunması, maddi ve manevi mağduriyetlerinin giderilmesi ve sorumluların hukuk önünde hesap vermesi adına sürecin her aşamasını hassasiyetle takip etmeye devam edeceğiz."),
            ('quote', "Hiçbir emekçinin hayatının değersiz olmadığı bilinciyle, adalet yerini bulana kadar Seyit Nuri İlgen'in ailesinin ve kurye camiasının yanında olmaya devam edeceğiz."),
        ],
    },
    {
        'slug': 'motosiklet-roportaj',
        'baslik': 'Trafik Kazalarında Hukuki Haklar ve Motosiklet Sürücülerinin Tazminat Hakları',
        'kategori': 'Röportaj · Video',
        'kaynak': 'Hayat Motorcuya Güzel (YouTube)',
        'gorsel': 'assets/basin/motosiklet-roportaj.jpg',
        'youtube': 'Ao1cEjydDrw',
        'video_link': 'https://youtu.be/Ao1cEjydDrw',
        'ozet': "Motosiklet dünyasına yönelik yayın yapan İsmail Biçer'in programında, trafik kazaları ve motosiklet sürücülerinin hukuki hakları hakkında merak edilen soruları yanıtladık.",
        'blocks': [
            ('p', 'Trafik kazaları, meydana geldiği andan itibaren hem maddi hem de manevi açıdan önemli sonuçlar doğurabilmektedir. Özellikle motosiklet sürücülerinin karıştığı kazalarda, kazanın oluş şekli, kusur durumu, sigorta teminatları ve tazminat hakları konusunda birçok soru gündeme gelmektedir.'),
            ('p', 'Gökçe Hukuk olarak trafik kazalarından kaynaklanan hukuki uyuşmazlıklar, sigorta başvuruları ve tazminat davaları alanında çalışmalar yürütüyoruz. Bu kapsamda, trafik kazası yaşayan kişilerin haklarını daha iyi tanıyabilmeleri ve kaza sonrasında hangi hukuki yolları izleyebilecekleri konusunda bilinçlenmeleri amacıyla bilgilendirici içerikler hazırlıyoruz.'),
            ('p', "Bu doğrultuda, motosiklet dünyasına yönelik yayın yapan İsmail Biçer'in programına konuk olarak trafik kazaları ve motosiklet sürücülerinin hukuki hakları hakkında merak edilen soruları yanıtladık."),
            ('video', None),
            ('h2', 'Röportajda Hangi Konuları Ele Aldık?'),
            ('p', 'Yaklaşık 47 dakika süren söyleşide, trafik kazası sonrasında sıklıkla karşılaşılan sorunları ve uygulamada merak edilen hukuki konuları değerlendirdik. Röportajda özellikle şu başlıklar üzerinde durduk:'),
            ('list', [
                ('Hasar danışmanlık şirketlerinin aramaları', 'Kaza sonrasında kişisel bilgilere nasıl ulaşıldığı, hasar danışmanlık şirketlerinin ve aracıların yaptığı aramalar karşısında nelere dikkat edilmesi gerektiği.'),
                ('Kaza anında yapılması gerekenler', 'Olay yerinde alınması gereken güvenlik önlemleri, fotoğraf ve video gibi delillerin toplanması, kolluk kuvvetlerine başvurulması ve kaza tespit tutanağının önemi.'),
                ('Kusur oranının belirlenmesi', 'Trafik kazalarında kusur değerlendirmesinin nasıl yapıldığı, kaza tespit tutanağının önemi ve hatalı değerlendirmelere karşı başvurulabilecek hukuki yollar.'),
                ('Motosiklet kazalarında deliller', 'Kask kamerası kayıtları ve diğer görüntülerin kazanın oluş şeklinin ortaya konulmasındaki rolü.'),
                ('Kask ve koruyucu ekipman kullanımı', 'Koruyucu ekipmanların kullanılmamasının kaza sonrasında tazminat değerlendirmesine etkisi.'),
                ('Artçı yolcunun hakları', 'Motosiklette yolcu olarak bulunan kişilerin kaza sonrasında sahip oldukları tazminat ve diğer hukuki haklar.'),
                ('Başkasına ait motosikletle yapılan kazalar', 'Sürücü ve araç işleteninin hukuki sorumluluğunun değerlendirilmesi.'),
                ('Temassız trafik kazaları', 'Araçların doğrudan çarpışmadığı ancak bir aracın hareketi nedeniyle başka bir sürücünün kazaya karıştığı durumlarda sorumluluk ve tazminat değerlendirmesi.'),
                ('Çarpıp kaçan veya sigortasız araçların neden olduğu kazalar', "Belirli koşullarda Güvence Hesabı'na başvuru imkânı ve bedensel zararların karşılanmasına ilişkin süreç."),
                ('Motosikletlerde değer kaybı', 'Kaza sonrasında motosiklette meydana gelen değer kaybının hangi koşullarda talep edilebileceği.'),
                ('Yol kusurlarından kaynaklanan kazalar', 'Bozuk yol, gerekli işaretlemelerin bulunmaması ve yol güvenliğine ilişkin eksiklikler nedeniyle meydana gelen kazalarda ilgili idarelerin sorumluluğu.'),
                ('Trafik kurallarına uyulmasının önemi', 'Özellikle motosiklet sürücülerinin trafikte karşılaşabileceği riskler ve tehlikeli sürüşlerin doğurabileceği hukuki sonuçlar.'),
            ]),
            ('h2', 'Trafik Kazası Sonrasında Haklarınızı Bilmeniz Önemlidir'),
            ('p', 'Bir trafik kazasının ardından yalnızca araç hasarının giderilmesi değil; yaralanma, sürekli iş göremezlik, geçici iş göremezlik, destekten yoksun kalma, araç değer kaybı ve diğer maddi zararlar bakımından da hakların değerlendirilmesi gerekir.'),
            ('p', 'Her kazanın oluş şekli ve hukuki sonuçları birbirinden farklıdır. Bu nedenle kusur oranı, sigorta poliçesinin kapsamı, başvuru süreleri, faiz başlangıcı ve talep edilebilecek tazminat kalemleri somut olayın özelliklerine göre incelenmelidir.'),
            ('p', 'Gökçe Hukuk olarak trafik kazalarından kaynaklanan hak ve taleplerin doğru değerlendirilmesinin, hak kayıplarının önlenmesi bakımından önemli olduğuna inanıyoruz. Amacımız, hukuki süreçlerde ihtiyaç duyulan doğru bilginin ulaşılabilir olmasına katkı sunmaktır.'),
            ('p', 'Röportajımızda trafik kazaları ve motosiklet sürücülerinin hukuki hakları hakkında merak edilen birçok soruyu ele aldık. Konuya ilişkin değerlendirmelerimizi ve açıklamalarımızı yukarıdaki videodan izleyebilirsiniz.'),
        ],
    },
    {
        'slug': 'kurye-isbirligi',
        'baslik': 'Motosikletli Kurye Camiasıyla Hukuki İş Birliğimiz Yeni Yılda da Devam Ediyor',
        'kategori': 'İş Birliği',
        'kaynak': 'Gökçe Hukuk Bürosu',
        'gorsel': 'assets/basin/kurye-isbirligi.jpg',
        'ozet': 'Antalya Motosikletli Kuryeler Derneği ve Akdeniz Motosikletli Kuryeler Federasyonu ile hukuki danışmanlık iş birliğimizin yeni yılda da devamı konusunda mutabakata vardık.',
        'blocks': [
            ('p', 'Gökçe Hukuk Bürosu olarak, önceki yıllarda olduğu gibi yeni yılda da <strong>Antalya Motosikletli Kuryeler Derneği</strong> ve <strong>Akdeniz Motosikletli Kuryeler Federasyonu</strong> ile hukuki danışmanlık iş birliğimizin devamı konusunda mutabakata vardık.'),
            ('p', 'Motosikletli kurye çalışanlarının mesleki faaliyetleri sırasında karşılaştıkları hukuki sorunlarda yanlarında olmak, haklarının korunmasına katkı sunmak ve ihtiyaç duydukları hukuki desteği sağlamak amacıyla yürüttüğümüz bu iş birliğini sürdürmekten memnuniyet duyuyoruz.'),
            ('p', 'Gökçe Hukuk olarak; özellikle trafik kazalarından kaynaklanan tazminat uyuşmazlıkları, iş hukuku ve mesleki faaliyetlerle bağlantılı hukuki süreçlerdeki uzmanlık ve deneyimimizle motosikletli kurye emekçilerinin yanında olmaya devam edeceğiz.'),
            ('quote', 'Emeğin, hakkın ve hukuki güvenliğin yanında; yeni yılda da birlikteyiz.'),
        ],
    },
    {
        'slug': 'kurye-aciklama',
        'baslik': "Gökçe Hukuk Bürosu'ndan Kamuoyuna ve Kurye Camiasına Açıklama",
        'kategori': 'Basın Açıklaması',
        'kaynak': 'Gökçe Hukuk Bürosu',
        'gorsel': 'assets/basin/kurye-aciklama.jpg',
        'ozet': "Saldırıya uğrayan motosikletli kurye Semih Sungur'a yönelik şiddeti kınıyor; adli ve hukuki süreci başından itibaren yakından takip ediyoruz.",
        'blocks': [
            ('p', "Sipariş almak için gittiği işletmede saldırıya uğrayan ve eline 30 dikiş atılan motosikletli kurye arkadaşımız <strong>Semih Sungur</strong>'a yönelik şiddeti kınıyor, kendisine ve ailesine geçmiş olsun dileklerimizi iletiyoruz."),
            ('p', '<strong>Antalya Motosikletli Kuryeler Derneği</strong> ve <strong>Akdeniz Motosikletli Kuryeler Federasyonu</strong> bünyesinde gerçekleştirilen basın açıklaması ve destek kortejinde yer alarak mesleğini icra ederken şiddete maruz kalan emekçilerimizin yanında olduğumuzu ve hukuki hakların korunması adına sürecin takipçisi olacağımızı kamuoyuyla paylaştık.'),
            ('p', '<strong>Gökçe Hukuk Bürosu</strong> olarak; yaşanan saldırıya ilişkin adli ve hukuki süreci başından itibaren yakından takip ediyor, faillerin hukuk önünde hak ettikleri cezayı almaları ve mağduriyetin giderilmesi için gereken tüm hukuki adımları titizlikle sürdürüyoruz.'),
            ('quote', 'Emeğin ve güvenli çalışma koşullarının her zaman yanında olmaya devam edeceğiz.'),
        ],
    },
]


def render_blocks(it):
    out = []
    for kind, val in it['blocks']:
        if kind == 'p':
            out.append(f'<p>{val}</p>')
        elif kind == 'h2':
            out.append(f'<h2>{E(val)}</h2>')
        elif kind == 'quote':
            out.append(f'<blockquote>{E(val)}</blockquote>')
        elif kind == 'list':
            lis = ''.join(f'<li><strong>{E(a)}:</strong> {E(b)}</li>' for a, b in val)
            out.append(f'<ul class="pa-list">{lis}</ul>')
        elif kind == 'video':
            out.append(
                f'<div class="pa-video"><iframe src="https://www.youtube-nocookie.com/embed/{it["youtube"]}" '
                f'title="{E(it["baslik"])}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" '
                f'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'
                f'<p class="pa-video-link"><a href="{it["video_link"]}" target="_blank" rel="noopener noreferrer">Videoyu YouTube\'da izleyin →</a></p>')
    return '\n      '.join(out)


for idx, it in enumerate(ITEMS):
    others = [o for o in ITEMS if o is not it]
    other_html = ''.join(
        f'<a href="/basin/{o["slug"]}" class="pa-other"><span class="pa-other-tag">{E(o["kategori"])}</span><span class="pa-other-title">{E(o["baslik"])}</span></a>'
        for o in others)
    head = HEAD
    import re
    head = re.sub(r'<title>.*?</title>', f'<title>{E(it["baslik"])} | Gökçe Hukuk Danışmanlık</title>', head, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{E(it["ozet"])}">', head, count=1)
    body = f'''

<!-- ============ HABER BAŞLIĞI ============ -->
<section class="pa-hero">
  <div class="pa-hero-inner">
    <nav class="sd-crumbs" aria-label="Sayfa yolu"><a href="/">Ana Sayfa</a><span>/</span><a href="/#basinda-biz">Basında Biz</a><span>/</span><span aria-current="page">{E(it["kategori"])}</span></nav>
    <p class="eyebrow eyebrow--light">{E(it["kategori"])}</p>
    <h1 class="pa-title">{E(it["baslik"])}</h1>
    <p class="pa-source">{E(it["kaynak"])}</p>
  </div>
</section>

<!-- ============ HABER METNİ ============ -->
<section class="py-10 sm:py-14 lg:py-16 px-6 lg:px-10 bg-cream">
  <article class="press-article">
    <figure class="pa-figure"><img src="/{it["gorsel"]}" alt="{E(it["baslik"])}"></figure>
    <div class="pa-body">
      {render_blocks(it)}
    </div>
    <div class="pa-back"><a href="/#basinda-biz">← Basında Biz'e dön</a></div>
  </article>
</section>

<!-- ============ DİĞER HABERLER ============ -->
<section class="py-10 sm:py-14 lg:py-16 px-6 lg:px-10 bg-white">
  <div class="max-w-4xl mx-auto">
    <p class="eyebrow">Basında Biz</p>
    <h2 class="section-title">Diğer haberler</h2>
    <div class="pa-others">{other_html}</div>
  </div>
</section>

'''
    os.makedirs(ROOT + 'basin', exist_ok=True)
    io.open(ROOT + f'basin/{it["slug"]}.html', 'w', encoding='utf-8', newline='').write(head + body + TAIL)
    print('wrote', it['slug'])

data = {
    '_nasil_guncellenir': "Her haber için bir kayıt ekleyin. 'gorsel': assets/basin/ altındaki görselin yolu (boşsa süslü kapak). 'link': kartın gideceği adres (site içi haber sayfası /basin/<ad> veya dış bağlantı). 'tarih' boş bırakılabilir. Liste boşsa Basında Biz bölümü görünmez.",
    'haberler': [
        {'baslik': it['baslik'], 'kaynak': it['kaynak'], 'tarih': '', 'kategori': it['kategori'],
         'ozet': it['ozet'], 'alinti': '', 'gorsel': it['gorsel'], 'link': f'/basin/{it["slug"]}'}
        for it in ITEMS
    ],
}
io.open(ROOT + 'data/basin.json', 'w', encoding='utf-8', newline='\n').write(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
print('basin.json updated')

subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'seo.py')], check=True)
