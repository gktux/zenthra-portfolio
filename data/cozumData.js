// Depo Live cozum sayfalari (/depo-takip-programi, /stok-takip-programi ...).
// Aralik 2026'da app.zenthrabilisim.com.tr'den tasindi; oradaki adresler buraya 301 verir,
// slug DEGISTIRILMEZ. Kurallar:
//  - "depo programi" /projects/depo-live sayfasinin hedefi, burada ayri sayfa acilmaz.
//  - Her sayfanin acisi farkli; ayni metin kelime degistirilerek cogaltilmaz.
//  - Yalniz urunde gercekten olan ozellik yazilir. Fiyat buraya yazilmaz.

export const cozumListesi = [
  {
    slug: 'depo-takip-programi',
    ad: 'Depo Takip Programı',
    title: 'Depo Takip Programı — Raf Bazlı Stok Takibi',
    description:
      'Depo takip programı ile her ürünün hangi rafta, hangi partide olduğunu görün. Barkodlu giriş-çıkış, depolar arası transfer ve hareket geçmişi tek ekranda.',
    h1: 'Depo takip programı: her ürün, her raf, her hareket kayıt altında.',
    ozet:
      'Depo takip programı, depoya giren ve çıkan malı adet, raf, parti ve kullanıcı bazında kaydeden yazılımdır. Zenthra Depo Live bu kaydı barkodla, işlem anında tutar; kimin neyi ne zaman hangi raftan aldığı ekranda tek bakışta görünür.',
    gorsel: { src: '/depo-live-shots/2.jpg', alt: 'Depo takip programı ekranı: ürün, raf konumu, fiziksel ve müsait stok listesi' },
    bolumler: [
      {
        baslik: 'Depo takip programı ne işe yarar?',
        paragraflar: [
          'Excel’deki giriş-çıkış tablosu yalnızca birinin yazdığını bilir. Mal rafa konduğu, yer değiştirdiği ya da yanlış koliye girdiği anda tablo gerçeklikten kopar. Depo takip programı kaydı işin kendisine bağlar: barkod okunmadan hareket olmaz, okunan her hareket stoğa anında yansır.',
          'Böylece “bu ürün depoda var mı?” sorusu telefonla depoyu aramadan, ekrandan cevaplanır.',
        ],
        maddeler: [
          'Ürünün hangi depoda, hangi rafta, kaç adet durduğu',
          'Partisi, seri numarası ve son kullanma tarihi',
          'Son hareketi kimin, hangi işlemle yaptığı',
          'Transferde (yolda) ve siparişe ayrılmış miktar',
          'Kritik seviyenin altına düşen ürünler',
        ],
      },
      {
        baslik: 'Giriş ve çıkışlar nasıl takip edilir?',
        paragraflar: [
          'Mal kabulde irsaliyedeki kalemler barkodla sayılır; eksik ya da fazla gelen ürün kabul sırasında görünür. Kabul edilen mal için sistem uygun rafı önerir, personel rafı okutarak yerleştirmeyi onaylar.',
          'Çıkışta sipariş toplama listesine dönüşür. Personel rafları sırayla dolaşır, her okutma stoktan düşer, yanlış ürün okutulursa uyarı alır. Sevkiyat, irsaliye veya e-İrsaliye ile kapanır.',
        ],
        maddeler: [
          'Mal kabul ve iade girişi',
          'Raf yerleştirme ve raflar arası taşıma',
          'Depolar arası transfer',
          'Toplama ve sevkiyat',
          'Sayım düzeltmesi',
        ],
      },
      {
        baslik: 'Hareket geçmişi ve izlenebilirlik',
        paragraflar: [
          'Her stok hareketi kullanıcı ve zaman bilgisiyle saklanır. Bir ürünün depoya hangi irsaliyeyle girdiğini, hangi raflarda beklediğini ve hangi siparişle çıktığını geriye dönük izleyebilirsiniz.',
          'Lot ve seri numarası tutulan ürünlerde bu izleme parti bazına iner. Bir partide sorun çıktığında o partinin hangi müşterilere gittiği listelenebilir.',
        ],
      },
      {
        baslik: 'Birden fazla depo ve şube',
        paragraflar: [
          'Depo Live çok depolu çalışır. Her deponun raf yapısı ayrı tanımlanır; depolar arasında transfer emri açılır, yoldaki stok ayrıca görünür. Kullanıcıların hangi depoda işlem yapabileceği yetki gruplarıyla sınırlanır.',
        ],
      },
      {
        baslik: 'Uyarılar ve raporlar',
        paragraflar: [
          'Kritik stok, bekleyen sevkiyat ve sayım farkları canlı bildirim olarak düşer. Yeniden sipariş noktası raporu hangi ürünün ne zaman tükeneceğini gösterir; stok değerleme raporu deponun parasal karşılığını verir.',
        ],
      },
      {
        baslik: 'Kimler depo takip programı kullanır?',
        paragraflar: [
          'Depo takibine ihtiyaç, ürün sayısından çok rafın ve elin çoğalmasıyla doğar. Tek kişinin baktığı bir arka odada hafıza yeter; ikinci personel, ikinci depo ya da yüzlerce raf gözü geldiğinde yetmez.',
        ],
        maddeler: [
          'Toptancı ve distribütörler: çok kalemli sevkiyat, depolar arası transfer',
          'E-ticaret işletmeleri: günlük çok sayıda küçük sipariş',
          'Gıda, kozmetik ve medikal: parti ve son kullanma tarihi zorunluluğu',
          'Yedek parça ve hırdavat: binlerce benzer kodlu ürün',
          'Üretim işletmeleri: hammadde ve mamul deposunun ayrı izlenmesi',
        ],
      },
      {
        baslik: 'İlk hafta: depo takibine geçiş planı',
        paragraflar: [
          'Geçişi tek seferde yapmak yerine adım adım ilerlemek, eski düzenle yenisi arasındaki karışıklığı önler.',
        ],
        maddeler: [
          '1. gün: depo ve raf adreslerini tanımlayın, raf etiketlerini basın',
          '2. gün: ürün listesini Excel şablonuyla aktarın',
          '3–4. gün: açılış stoğunu raf raf barkodla sayın',
          '5. gün: mal kabul ve sevkiyatı sistemden yürütmeye başlayın',
          '1. haftanın sonu: ilk fark raporunu ve kritik stok listesini inceleyin',
        ],
      },
    ],
    sss: [
      {
        q: 'Depo takip programı ile stok takip programı aynı şey mi?',
        a: 'Stok takibi miktarı izler; depo takibi buna konumu (depo, raf) ve hareketin kendisini ekler. Tek rafta az ürünle çalışan işletmeye stok takibi yetebilir; raf ve personel sayısı arttıkça konum bilgisi şart olur. Depo Live ikisini aynı kayıtta tutar.',
      },
      {
        q: 'Hatalı girilen bir hareket ne olur?',
        a: 'Hatalı kayıt düzeltme işlemiyle giderilir. Kritik işlemler kullanıcı kimliğiyle denetim kaydına yazılır; böylece kimin neyi ne zaman değiştirdiği sonradan da izlenebilir.',
      },
      {
        q: 'Kaç kullanıcı aynı anda çalışabilir?',
        a: 'Kullanıcı sayısı seçtiğiniz plana göre belirlenir. Tüm kullanıcılar aynı stoğu anlık görür ve her biri kendi yetkisi dahilinde işlem yapar.',
      },
      {
        q: 'Depo takip programını denemek ücretli mi?',
        a: 'Hayır. Kayıt olduğunuzda 14 günlük, tüm modülleri açık bir deneme hesabı açılır. Kredi kartı istenmez, kurulum ücreti yoktur.',
      },
      {
        q: 'İnternet kesilirse depo durur mu?',
        a: 'Depo Live bulutta çalıştığı için işlem kaydı internet bağlantısı ister. Telefonun mobil verisi, depo Wi-Fi’ı kesildiğinde yedek olarak kullanılabilir; veriler sunucuda tutulduğu için cihaz değişse de kayıt kaybolmaz.',
      },
    ],
    rehber: {
      baslik: 'Depo yönetim programı nedir, nasıl seçilir?',
      url: '/rehber/depo-yonetim-programi',
    },
    guncelleme: '2026-12-23',
  },

  {
    slug: 'stok-takip-programi',
    ad: 'Stok Takip Programı',
    title: 'Stok Takip Programı — Barkodlu, Bulut Tabanlı',
    description:
      'Stok takip programı: anlık stok, kritik stok uyarısı, parti ve son kullanma tarihi takibi, stok değerleme. Excel listenizi aktarın, 14 gün ücretsiz başlayın.',
    h1: 'Stok takip programı: elinizdeki malı tahminle değil, kayıtla bilin.',
    ozet:
      'Stok takip programı, işletmenin elindeki ürün miktarını ve değerini anlık tutan yazılımdır. Zenthra Depo Live stoğu yalnızca toplam adet olarak değil; depo, raf, parti ve son kullanma tarihi kırılımıyla tutar ve satılabilir miktarı siparişe ayrılandan ayırır.',
    gorsel: { src: '/depo-live-shots/5.jpg', alt: 'Stok takip programı raporları: stok değeri, marj ve hareket analizi' },
    bolumler: [
      {
        baslik: 'Fiziksel stok, müsait stok ve rezerve stok',
        paragraflar: [
          'Rafta 100 adet duran bir ürünün 30 adedi onaylanmış siparişlere ayrılmışsa satılabilecek miktar 70’tir. Basit stok listeleri bu ayrımı yapmaz; aynı mal iki müşteriye satılır, sorun sevkiyat günü ortaya çıkar.',
          'Depo Live her ürün için fiziksel, rezerve ve müsait stoğu ayrı gösterir. Sipariş onaylandığında miktar rezerve edilir, sevk edildiğinde fiziksel stoktan düşer.',
        ],
      },
      {
        baslik: 'Kritik stok ve yeniden sipariş noktası',
        paragraflar: [
          'Her ürün için asgari seviye tanımlanır. Stok bu seviyenin altına indiğinde bildirim düşer. Yeniden sipariş noktası raporu, ürünlerin tükenme sırasını ve sipariş verilmesi gereken miktarı listeler; satın alma tahminle değil veriyle yapılır.',
        ],
      },
      {
        baslik: 'Parti, seri numarası ve son kullanma tarihi',
        paragraflar: [
          'Gıda, kozmetik, medikal ürün ve yedek parça gibi alanlarda yalnızca adet bilmek yetmez. Depo Live lot, seri numarası ve son kullanma tarihini ürünle birlikte tutar.',
          'Çıkışta sistem hangi partinin kullanılacağına kurala göre karar verir: son kullanma tarihi olan ürünlerde FEFO (süresi ilk dolan ilk çıkar), diğerlerinde FIFO (ilk giren ilk çıkar). Şüpheli partiler karantinaya alınır ve satışa kapanır.',
        ],
      },
      {
        baslik: 'Stok değerleme ve maliyet',
        paragraflar: [
          'Stok değerleme raporu depodaki malın toplam değerini verir. Navlun, gümrük ve benzeri ek giderler landed cost ile ürün maliyetine dağıtılabilir; marj raporları gerçek maliyet üzerinden hesaplanır.',
        ],
      },
      {
        baslik: 'Excel’den geçiş',
        paragraflar: [
          'Ürün listenizi baştan yazmanız gerekmez. Açılır listeli Excel şablonuna ürün, barkod, birim ve depo/raf bilgisini doldurup yüklediğinizde ürün kartları toplu oluşur.',
        ],
        maddeler: [
          'Şablonu indirin',
          'Ürün, barkod, birim ve depo/raf bilgisini doldurun',
          'Dosyayı yükleyin, ürün kartları toplu oluşsun',
          'Açılış stoğunu barkodlu sayımla doğrulayın',
        ],
      },
      {
        baslik: 'Stok hataları nereden çıkar?',
        paragraflar: [
          'Kayıtla raf arasındaki farkın çoğu hırsızlıktan değil, süreçten gelir. Stok takip programının asıl işi bu kaynakları kapatmaktır.',
        ],
        maddeler: [
          'Kayıt girilmeden yapılan çıkış: barkod okutulmadan hareket olmaz',
          'Yanlış ürün koduyla giriş: okutma, benzer kodları karıştırmaz',
          'Birim karışıklığı (koli/adet): çevrim oranı ürün kartında tanımlıdır',
          'Aynı malın iki müşteriye satılması: rezerve stok ayrıdır',
          'Süresi geçen ürünün rafta unutulması: FEFO ve SKT uyarısı',
        ],
      },
      {
        baslik: 'Stok devir hızı ve ölü stok',
        paragraflar: [
          'Stokta bekleyen her ürün bağlanmış paradır. Hareket raporları hangi ürünlerin hızlı döndüğünü, hangilerinin aylardır kıpırdamadığını gösterir. Ölü stoğu erken görmek, kampanya ya da iade kararını zararı büyümeden almayı sağlar.',
        ],
      },
    ],
    sss: [
      {
        q: 'Ücretsiz stok takip programı var mı?',
        a: 'Piyasada ücretsiz sürümler bulunur; çoğu tek kullanıcı, tek depo ve sınırlı ürünle çalışır. Depo Live’ı 14 gün boyunca tüm modülleriyle ücretsiz kullanabilirsiniz. Kredi kartı istenmez; süre sonunda isterseniz aboneliğe geçersiniz.',
      },
      {
        q: 'Stok takip programı muhasebe programının yerine geçer mi?',
        a: 'Tamamlar. Muhasebe programı stoğun parasal kaydını tutar; Depo Live malın fiziksel olarak nerede ve hangi durumda olduğunu yönetir. İrsaliye ve e-İrsaliye de Depo Live içinden düzenlenir.',
      },
      {
        q: 'Ürünü koli ile alıp adet ile satıyorum, sorun olur mu?',
        a: 'Olmaz. Ürün adet, koli, palet gibi farklı birimlerle tanımlanır; çevrim oranı girildiğinde koli olarak kabul edilen mal stoğa adet olarak işlenir.',
      },
      {
        q: 'Stok takibini telefondan yapabilir miyim?',
        a: 'Evet. Depo Live tarayıcıda çalışır; telefon kamerası barkod okur. Stok sorgulama, mal kabul, sayım ve sevkiyat telefondan yapılır.',
      },
      {
        q: 'Excel ile stok takibi yetmez mi?',
        a: 'Tek kişi ve az ürünle yetebilir. Birden fazla kişi aynı dosyaya yazmaya başladığında, raf bilgisi gerektiğinde ya da parti ve son kullanma tarihi izlenmesi gerektiğinde Excel kaydı gerçek stoktan kopar. Excel listeniz Depo Live’a şablonla aktarılır.',
      },
    ],
    rehber: {
      baslik: 'Stok takip programı rehberi: seçim kriterleri ve sık hatalar',
      url: '/rehber/stok-takip-programi',
    },
    guncelleme: '2026-12-23',
  },

  {
    slug: 'depo-yonetim-sistemi',
    ad: 'Depo Yönetim Sistemi (WMS)',
    title: 'Depo Yönetim Sistemi (WMS) — Dalga Toplama, FEFO',
    description:
      'Depo yönetim sistemi (WMS): raf adresleme, yerleştirme önerisi, dalga toplama, FEFO/FIFO ve e-İrsaliye. Bulut tabanlı, kurulumsuz. 14 gün ücretsiz.',
    h1: 'Depo yönetim sistemi (WMS): deponun işleyişini kurallara bağlayın.',
    ozet:
      'Depo yönetim sistemi (Warehouse Management System, WMS), malın depoya girişinden sevkine kadar her adımı kurallara bağlayan yazılımdır. Stok programı elinizde ne olduğunu söyler; WMS ne yapılacağını söyler: malın hangi rafa konacağını, hangi partiden toplanacağını, personelin hangi sırayla yürüyeceğini.',
    gorsel: { src: '/depo-live-shots/4.jpg', alt: 'Depo yönetim sistemi 2D raf haritası: raf doluluğu, SKT ve karantina durumu' },
    bolumler: [
      {
        baslik: 'WMS ile stok programı arasındaki fark',
        paragraflar: [
          'Stok programı kayıt tutar; WMS işi yönetir. Fark, depoda kaç kişinin çalıştığı ve kaç rafın olduğu arttıkça büyür.',
        ],
        maddeler: [
          'Stok programı: ürün başına toplam adet. WMS: adet + raf + parti + durum',
          'Stok programı: hareketi sonradan yazar. WMS: hareketi barkodla, işlem anında alır',
          'Stok programı: rafı personel hatırlar. WMS: rafı sistem önerir, okutma doğrular',
          'Stok programı: toplama sırası personele kalır. WMS: rota ve parti kuralla belirlenir',
        ],
      },
      {
        baslik: 'Raf adresleme ve yerleştirme',
        paragraflar: [
          'Her raf gözü bir adres alır; örneğin A-03-2 koridor, raf ve katı gösterir. Raf etiketleri kurulum sihirbazında toplu üretilip basılır.',
          'Mal kabulden sonra sistem ürün için uygun rafı önerir. Personel rafı okutarak yerleştirmeyi onaylar; yanlış rafa konan mal okutma anında fark edilir. 2D depo haritası raf doluluğunu, son kullanma tarihi yaklaşanları ve karantinadaki ürünleri tek ekranda gösterir.',
        ],
      },
      {
        baslik: 'Toplama: tekli sipariş ve dalga toplama',
        paragraflar: [
          'Az sayıda büyük siparişte her sipariş kendi toplama listesiyle, raf sırasına göre toplanır.',
          'Çok sayıda küçük siparişte ise dalga toplama devreye girer: siparişler bir dalgada birleştirilir, personel depoyu tek turda dolaşır, toplanan ürünler ardından siparişlere ayrılır. Aynı rafa tekrar tekrar gidilmez, yürüme mesafesi kısalır. Her okutmada yanlış ürün ve yanlış raf kontrolü yapılır.',
        ],
      },
      {
        baslik: 'FEFO ve FIFO çıkış kuralları',
        paragraflar: [
          'Lot takibi yapılan ürünlerde hangi partinin çıkacağına personel değil sistem karar verir. Son kullanma tarihi olan ürünlerde süresi ilk dolan parti (FEFO), diğerlerinde ilk giren parti (FIFO) tahsis edilir. Böylece rafta süresi geçmiş ürün birikmez.',
        ],
      },
      {
        baslik: 'Sevkiyat, e-İrsaliye ve kargo',
        paragraflar: [
          'Toplanan ürünler koli veya palet olarak hazırlanır; irsaliye ve e-İrsaliye sistemden düzenlenir. Kargo firması ve gönderi bilgisi siparişle birlikte tutulur, sevkiyatın hangi aşamada olduğu ekrandan izlenir.',
        ],
      },
      {
        baslik: 'Bulut WMS mi, kurulu WMS mi?',
        paragraflar: [
          'Depo Live iki şekilde kullanılır. Bulut sürümde sunucu, güncelleme ve gecelik şifreli yedek bizdedir; kayıt olduğunuz anda kullanıma hazırdır. Verisini şirket içinde tutmak isteyen işletmelerde ise aynı program kendi sunucunuza kurulur (on-premise) ve ihtiyaca göre tekliflendirilir. İkisinde de personel ayrı cihaz yerine telefonuyla çalışır.',
        ],
      },
      {
        baslik: 'Bir siparişin WMS içindeki yolculuğu',
        paragraflar: [
          'WMS’in değeri tek bir özellikte değil, adımların birbirine bağlanmasındadır. Bir siparişin depodan çıkışı şöyle akar:',
        ],
        maddeler: [
          'Sipariş onaylanır, miktar müsait stoktan rezerve edilir',
          'Sistem FEFO/FIFO kuralıyla hangi partinin, hangi raftan çıkacağını belirler',
          'Sipariş tekli toplamaya ya da bir dalgaya alınır',
          'Personel raf sırasıyla toplar; her okutma ürün ve raf kontrolünden geçer',
          'Ürünler paketlenir, irsaliye veya e-İrsaliye düzenlenir',
          'Sevk edilen miktar fiziksel stoktan düşer, hareket geçmişine yazılır',
        ],
      },
      {
        baslik: 'WMS seçerken sorulacak sorular',
        maddeler: [
          'Raf adresleme ve yerleştirme önerisi var mı?',
          'Lot, seri numarası ve son kullanma tarihi tutuluyor mu?',
          'Çıkışta parti seçimini sistem mi yapıyor, personel mi?',
          'Toplama sırasında yanlış ürün okutulunca uyarı veriyor mu?',
          'Ayrı el terminali şart mı, telefonla çalışılabiliyor mu?',
          'Kurulum ve uyarlama süresi ne kadar, deneme imkânı var mı?',
        ],
        paragraflar: [
          'Bu soruların cevabı, satın alınan yazılımın gerçekten bir WMS mi yoksa adı WMS olan bir stok listesi mi olduğunu gösterir.',
        ],
      },
    ],
    sss: [
      {
        q: 'WMS hangi işletmeler için gerekli?',
        a: 'Raf sayısı yüzleri geçen, birden fazla personelin aynı anda çalıştığı, lot veya son kullanma tarihi takip eden ya da günde çok sayıda sipariş çıkaran işletmeler için. Bu noktadan sonra stoğu kayıtla tutmak yetmez, işleyişin kurala bağlanması gerekir.',
      },
      {
        q: 'Depo yönetim sistemi kurulumu ne kadar sürer?',
        a: 'Bulut sürümde yazılım kurulumu yoktur; kayıt olduğunuz dakika içinde kurulum sihirbazı açılır. Depo, raf ve ürün tanımları deponun büyüklüğüne göre birkaç saat ile birkaç gün sürer.',
      },
      {
        q: 'Mevcut ERP veya muhasebe programımla birlikte kullanabilir miyim?',
        a: 'Depo Live tek başına çalışacak şekilde tasarlandı; sipariş, irsaliye ve e-İrsaliye içindedir. Mevcut sisteminizdeki ürün ve stok listeleri tablo hâlinde aktarılabilir. Özel entegrasyon ihtiyaçları için Zenthra Bilişim ile görüşebilirsiniz.',
      },
      {
        q: 'Dalga toplama nedir?',
        a: 'Birden fazla siparişin tek toplama turunda birleştirilmesidir. Personel depoyu bir kez dolaşır, toplanan ürünler ardından siparişlere ayrılır. Çok sayıda küçük siparişi olan depolarda yürüme mesafesini ciddi biçimde kısaltır.',
      },
      {
        q: 'FEFO ile FIFO arasındaki fark nedir?',
        a: 'FIFO ilk giren partiyi ilk çıkarır. FEFO ise son kullanma tarihi en erken dolan partiyi ilk çıkarır; giriş sırası farklı olsa bile. Gıda, kozmetik ve medikal ürünlerde FEFO, süresi geçen ürün kaybını önler.',
      },
    ],
    rehber: {
      baslik: 'WMS nedir? Depo yönetim sistemi rehberi',
      url: '/rehber/wms-nedir',
    },
    guncelleme: '2026-12-23',
  },

  {
    slug: 'barkodlu-stok-programi',
    ad: 'Barkodlu Stok Programı',
    title: 'Barkodlu Stok Programı — Telefonla Barkod Okuma',
    description:
      'Barkodlu stok programı: telefon kamerasıyla barkod ve QR okuma, ürün, raf ve koli etiketi basma, el terminali desteği. Ek cihaz almadan ücretsiz deneyin.',
    h1: 'Barkodlu stok programı: telefonunuz el terminali olsun.',
    ozet:
      'Barkodlu stok programı, ürün hareketlerini elle yazmak yerine barkod okutarak kaydeder; yazım hatası, yanlış ürün ve unutulmuş kayıt ortadan kalkar. Zenthra Depo Live’da barkodu telefon kamerası okur; işe başlamak için el terminali almanız gerekmez.',
    gorsel: { src: '/depo-live-shots/3.jpg', alt: 'Barkodlu stok programı: barkodla hızlı sipariş ve sevkiyat takibi ekranı' },
    bolumler: [
      {
        baslik: 'Barkod okutmanın depoya kattıkları',
        paragraflar: [
          'Elle kayıtta hata kaçınılmazdır: benzer kodlu iki ürün karışır, miktar yanlış yazılır, hareket sonradan girilmeyi bekler. Barkod okutma kaydı işin kendisine bağlar.',
        ],
        maddeler: [
          'Kayıt işlem anında oluşur, sonradan yazılmayı beklemez',
          'Yanlış ürün ve yanlış raf okutulduğunda uyarı verilir',
          'Yeni personel ürünleri ezberlemeden çalışır',
          'Mal kabul ve sayım süresi kısalır',
        ],
      },
      {
        baslik: 'Telefon kamerası mı, el terminali mi?',
        paragraflar: [
          'Küçük ve orta hacimli depolarda telefon kamerası yeterlidir. Depo Live tarayıcıda açılır, HTTPS bağlantısı üzerinden kamera erişimi verilir ve barkod ekrana tutularak okunur. Ayrı uygulama ya da cihaz gerekmez.',
          'Gün boyu yoğun okutma yapılan depolarda dahili tarayıcılı Android el terminalleri daha hızlıdır. Bu cihazlar tarayıcı çalıştırdığı için Depo Live aynı arayüzle açılır. Satın almadan önce cihazınızı deneme süresinde test etmenizi öneririz.',
        ],
      },
      {
        baslik: 'Desteklenen barkod türleri',
        paragraflar: [
          'Perakende ürünlerdeki üretici barkodları ve iç kullanım için üretilen barkodlar birlikte kullanılabilir.',
        ],
        maddeler: [
          'EAN-13 ve EAN-8: perakende ürün barkodları',
          'Code 128: raf, koli ve iç ürün kodları',
          'QR kod: raf ve belge okutma',
        ],
      },
      {
        baslik: 'Ürün, raf ve koli etiketi',
        paragraflar: [
          'Barkodu olmayan ürünler için sistem iç barkod üretir. Ürün, raf ve koli etiketleri tasarlanıp yazıcıdan basılır; raf etiketleri kurulum sihirbazında toplu oluşturulur. Etiket basıldığı anda terminalle okunmaya hazırdır.',
        ],
      },
      {
        baslik: 'Barkoda geçiş: nereden başlanır?',
        paragraflar: [
          'Barkoda geçmek için bütün ürünlerin etiketlenmesini beklemek gerekmez. En hızlı sonuç, en çok hareket gören ürünlerden ve raflardan başlamakla alınır.',
        ],
        maddeler: [
          'Üretici barkodu olan ürünleri ürün kartına okutarak eşleyin',
          'Barkodsuz ürünler için iç barkod üretip etiket basın',
          'Raf etiketlerini toplu basıp raflara yapıştırın',
          'Mal kabul ve sevkiyatı barkodla yürütmeye başlayın',
          'Kalan ürünleri ilk sayım sırasında etiketleyin',
        ],
      },
      {
        baslik: 'Okutma anında kontrol',
        paragraflar: [
          'Mal kabulde okutulan ürünler irsaliyeyle karşılaştırılır, eksik ve fazla kabul sırasında görünür. Toplamada siparişte olmayan ürün ya da yanlış raf okutulursa uyarı verilir. Sayımda okutulan miktar sistem stoğuyla karşılaştırılır, fark rapora düşer.',
        ],
      },
    ],
    sss: [
      {
        q: 'Barkodu olmayan ürünler için ne yapılır?',
        a: 'Depo Live bu ürünler için iç barkod üretir. Etiketi yazıcıdan basıp ürüne veya rafa yapıştırdığınızda ürün diğerleri gibi okutulur.',
      },
      {
        q: 'Hangi el terminalleri uyumlu?',
        a: 'Tarayıcı çalıştıran Android el terminallerinde Depo Live aynı arayüzle açılır. Satın almadan önce cihazınızı 14 günlük deneme süresinde test etmenizi öneririz.',
      },
      {
        q: 'Barkod yazıcısı almam gerekir mi?',
        a: 'Raf ve iç barkod etiketi basacaksanız etiket yazıcısı işinizi kolaylaştırır. Ürünleriniz zaten üretici barkodu taşıyorsa yazıcı olmadan başlayabilirsiniz.',
      },
      {
        q: 'Telefon kamerası barkodu okumazsa ne olur?',
        a: 'Kamera erişimi yalnızca HTTPS bağlantısında verilir; Depo Live bu bağlantıyla çalışır. Okunamayan barkodlarda kod elle de girilebilir.',
      },
      {
        q: 'Aynı ürünün farklı barkodları olabilir mi?',
        a: 'Olabilir. Örneğin adet ve koli için farklı barkod kullanılıyorsa her biri ilgili birimle eşlenir; koli barkodu okutulduğunda stoğa çevrim oranı kadar adet işlenir.',
      },
    ],
    rehber: {
      baslik: 'El terminali ile stok takibi nasıl yapılır?',
      url: '/rehber/el-terminali-ile-stok-takibi',
    },
    guncelleme: '2026-12-23',
  },

  {
    slug: 'depo-sayim-programi',
    ad: 'Depo Sayım Programı',
    title: 'Depo Sayım Programı — Barkodlu ve Kör Sayım',
    description:
      'Depo sayım programı: raf raf barkodla sayın, kör sayım yapın, farkları onayla stoğa işleyin. Kâğıt liste ve Excel birleştirme derdi biter.',
    h1: 'Depo sayım programı: barkodla sayın, farkı nedeniyle görün.',
    ozet:
      'Depo sayım programı, fiziksel sayımı kâğıt listeler yerine barkod okutarak yapmanızı ve sonucu sistem stoğuyla otomatik karşılaştırmanızı sağlar. Zenthra Depo Live’da sayım depo veya raf kapsamında açılır, fark raporu kendiliğinden çıkar ve düzeltme onaydan sonra stoğa işlenir.',
    gorsel: { src: '/depo-live-shots/2.jpg', alt: 'Depo sayım programı: raf bazında stok ve sayım listesi' },
    bolumler: [
      {
        baslik: 'Kâğıtla sayımın gizli maliyeti',
        paragraflar: [
          'Kâğıtla yapılan sayım iki kez emek ister: önce sayılır, sonra listeler Excel’e geçirilir. Bu sırada yazım hataları eklenir, aynı raf iki kez sayılır ya da hiç sayılmaz. Fark çıktığında nedenini bulmak günler alır.',
        ],
        maddeler: [
          'Listeleri bilgisayara geçirme ve birleştirme emeği',
          'Okunaksız el yazısı ve yanlış ürün kodu',
          'Sayılmadan atlanan veya iki kez sayılan raflar',
          'Fark nedenine dair hiçbir iz kalmaması',
        ],
      },
      {
        baslik: 'Barkodlu sayım adım adım',
        paragraflar: [
          'Sayım ekrandan açılır ve sahada telefonla yürür. Sonuç kimseye elle aktarılmaz.',
        ],
        maddeler: [
          'Sayım emri açılır: depo veya raf kapsamı seçilir',
          'Personel telefonla rafı ve ürünleri okutur',
          'Sistem sayılan miktarı kayıtlı stokla karşılaştırır',
          'Fark raporu yönetici onayına düşer',
          'Onaylanan farklar düzeltme kaydı olarak stoğa işlenir',
        ],
      },
      {
        baslik: 'Kör sayım',
        paragraflar: [
          'Personel sistemde kaç adet göründüğünü bilirse farkında olmadan o sayıya “yuvarlar”. Kör sayımda sistem miktarı sayım sürerken gizlenir; personel yalnızca gördüğünü sayar. Karşılaştırma sayım tamamlandıktan sonra yapılır, böylece sonuç gerçek durumu yansıtır.',
        ],
      },
      {
        baslik: 'Yıl sonu, dönemsel ve raf bazlı sayım',
        paragraflar: [
          'Yıl sonu sayımında tüm depo tek sayım emriyle kapsanır. Dönemsel sayımda belirli depo veya raf grupları seçilir.',
          'Raf bazında sayım, sayımı yılda bir büyük işten her gün birkaç rafa yayılan küçük bir rutine çevirmeye imkân verir. Hızlı dönen ve değerli ürünlerin rafları daha sık sayılır; hatalar biriktikten sonra değil, oluştuğu hafta bulunur.',
        ],
      },
      {
        baslik: 'Fark raporu ve izlenebilirlik',
        paragraflar: [
          'Fark raporu her ürün için kayıtlı miktarı, sayılan miktarı ve farkı gösterir. Sayımı kimin, ne zaman yaptığı kayıtlıdır. Lot takibi yapılan ürünlerde fark parti bazında görünür; hangi partide eksik olduğu bilinir.',
        ],
      },
      {
        baslik: 'Sayım gününe hazırlık listesi',
        paragraflar: [
          'İyi bir sayımın yarısı sayımdan önce yapılır. Bu hazırlık sayımı kısaltır ve farkların gerçek olmasını sağlar.',
        ],
        maddeler: [
          'Bekleyen mal kabul ve sevkiyatları kapatın ya da sayım kapsamı dışında tutun',
          'Raf etiketlerinin yerinde ve okunur olduğunu kontrol edin',
          'Sayım ekiplerine raf aralıklarını paylaştırın',
          'Barkodsuz ürünleri önceden etiketleyin',
          'Telefonların şarjını ve depo içi internet bağlantısını kontrol edin',
        ],
      },
      {
        baslik: 'Sayım sonucu nasıl yorumlanır?',
        paragraflar: [
          'Sayım doğruluğu, sayılan kalemler içinde farksız çıkanların oranıdır. Sağlıklı bir depoda hedef yüzde 98 ve üzeridir. Farkların belirli raflarda, belirli ürün gruplarında ya da belirli bir personelin işlemlerinde toplanması, sorunun kaynağını gösterir; düzeltme kaydı tek başına bu kaynağı kapatmaz.',
        ],
      },
    ],
    sss: [
      {
        q: 'Kör sayım nedir?',
        a: 'Sayım sırasında sistemdeki stok miktarının personelden gizlendiği sayım yöntemidir. Personel yalnızca gördüğünü sayar; karşılaştırma sayım bittikten sonra yapılır. Böylece sayım beklenen rakama göre yönlendirilmez.',
      },
      {
        q: 'Yıl sonu sayımı için uygun mu?',
        a: 'Evet. Sayım depo veya raf kapsamında açılır; personel telefonla okutur, sonuçlar fark raporunda toplanır ve onaylandıktan sonra stoğa işlenir. Kâğıt listeleri birleştirme adımı ortadan kalkar.',
      },
      {
        q: 'Sayım farkları nasıl düzeltilir?',
        a: 'Fark raporu onaylandığında düzeltme kaydı otomatik oluşur ve stok sayılan miktara çekilir. Düzeltmeyi kimin onayladığı kayıtta kalır.',
      },
      {
        q: 'Sayım için el terminali gerekir mi?',
        a: 'Hayır. Telefon kamerası barkodu okur. Yoğun sayım yapan depolar dilerse tarayıcı çalıştıran Android el terminallerini de aynı arayüzle kullanabilir.',
      },
      {
        q: 'Sayım sırasında depo kapatılmalı mı?',
        a: 'Raf bazlı sayımda gerekmez. Sayım belirli raflarla sınırlı açıldığında diğer raflarda mal kabul ve sevkiyat sürebilir. Tüm deponun tek seferde sayıldığı yıl sonu sayımında ise hareketlerin sayım süresince durdurulması önerilir.',
      },
    ],
    rehber: {
      baslik: 'Depo sayımı nasıl yapılır? Adım adım rehber',
      url: '/rehber/depo-sayimi-nasil-yapilir',
    },
    guncelleme: '2026-12-23',
  },

  {
    slug: 'e-ticaret-depo-programi',
    ad: 'E-Ticaret Depo Programı',
    title: 'E-Ticaret Depo Programı — Pazaryeri ve Sevkiyat',
    description:
      'E-ticaret depo programı: Trendyol ve Hepsiburada siparişlerini tek ekranda toplayın, dalga toplamayla hazırlayın. 14 gün ücretsiz.',
    h1: 'E-ticaret depo programı: doğru ürün, doğru koliye, zamanında.',
    ozet:
      'E-ticaret deposu, günde yüzlerce küçük siparişi hatasız ve hızlı çıkarmak zorundadır. Zenthra Depo Live pazaryeri siparişlerini tek listede toplar, toplamayı barkodla doğrular, sevkiyatı ve irsaliyeyi aynı akışta kapatır.',
    gorsel: { src: '/depo-live-shots/3.jpg', alt: 'E-ticaret depo programı: sipariş listesi ve sevkiyat durumu ekranı' },
    bolumler: [
      {
        baslik: 'Pazaryeri siparişleri tek listede',
        paragraflar: [
          'Her pazaryerinin paneline ayrı ayrı girip sipariş toplamak hem zaman kaybıdır hem de sipariş atlamaya açıktır. Depo Live’ın pazaryeri entegrasyon altyapısı Trendyol ve Hepsiburada için hazırdır; mağaza bilgileri entegrasyon ayarlarına girildiğinde siparişler depo ekranına düşer.',
        ],
      },
      {
        baslik: 'Dalga toplama ile hızlı hazırlık',
        paragraflar: [
          'Tek ürünlü yüzlerce siparişi tek tek toplamak, aynı rafa yüzlerce kez gitmek demektir. Dalga toplamada siparişler gruplanır, personel depoyu tek turda dolaşır, ürünler ardından siparişlere ayrılır.',
        ],
        maddeler: [
          'Siparişler dalgada birleştirilir',
          'Toplama listesi raf sırasına göre çıkar',
          'Her okutmada ürün ve raf doğrulanır',
          'Toplanan ürünler siparişlere ayrılıp paketlenir',
        ],
      },
      {
        baslik: 'Yanlış ürün gönderimini önleme',
        paragraflar: [
          'E-ticarette yanlış gönderilen her ürün iki kargo ücreti, bir iade işlemi ve olumsuz bir mağaza puanı demektir. Toplamada siparişte olmayan ürün okutulduğunda uyarı verilir; hata koliye girmeden yakalanır.',
        ],
      },
      {
        baslik: 'Sevkiyat ve irsaliye',
        paragraflar: [
          'Paketlenen sipariş sevkiyata alınır; kargo firması ve gönderi bilgisi siparişle birlikte tutulur. İrsaliye ve e-İrsaliye aynı akışta düzenlenir, siparişin hangi aşamada olduğu ekrandan izlenir.',
        ],
      },
      {
        baslik: 'İadeler',
        paragraflar: [
          'İade gelen ürün barkodla kabul edilir ve önce karantinaya alınır; kontrolden geçene kadar satılabilir stoğa karışmaz. İade hareketi de diğer hareketler gibi kullanıcı ve zaman bilgisiyle kayıt altındadır.',
        ],
      },
      {
        baslik: 'Kampanya dönemlerinde depo',
        paragraflar: [
          'İndirim günlerinde sipariş sayısı birkaç katına çıkar; hata oranı da onunla birlikte artar. Bu yükü kaldıran şey personel sayısından çok süreçtir: siparişlerin dalgalara bölünmesi, toplamanın raf sırasına dizilmesi ve her okutmanın doğrulanması.',
          'Yeni ve geçici personel ürünleri ezberlemeden çalışır; ekran hangi raftan neyin alınacağını söyler, yanlış okutmayı yakalar.',
        ],
      },
      {
        baslik: 'Depo ölçüleri: neyi takip etmeli?',
        maddeler: [
          'Siparişin depoya düşmesinden sevkine kadar geçen süre',
          'Yanlış veya eksik gönderilen sipariş oranı',
          'Kişi başı saatte toplanan kalem sayısı',
          'İade oranı ve iade nedenleri',
          'Satılabilir stok ile kayıtlı stok arasındaki fark',
        ],
        paragraflar: [
          'Bu ölçüler, depo büyüdükçe nerede tıkandığını gösterir. Depo Live’daki sipariş, hareket ve sayım kayıtları bu ölçülerin kaynağıdır.',
        ],
      },
    ],
    sss: [
      {
        q: 'Hangi pazaryerleriyle çalışır?',
        a: 'Pazaryeri entegrasyon altyapısı Trendyol ve Hepsiburada için hazırdır. Bağlantı, mağazanızın API bilgileri entegrasyon ayarlarına girilerek kurulur.',
      },
      {
        q: 'Küçük bir e-ticaret işletmesi için uygun mu?',
        a: 'Evet. Bulut tabanlıdır, kurulum ücreti yoktur ve telefon el terminali olarak kullanılır. Tek kişilik bir depodan çok personelli bir depoya kadar aynı sistemle büyüyebilirsiniz.',
      },
      {
        q: 'Pazaryeri panelinden ayrıca stok güncellemem gerekir mi?',
        a: 'Depo Live depodaki fiziksel stoğu ve siparişe ayrılan miktarı anlık tutar. Pazaryeri tarafındaki stok ve fiyat ayarlarını entegrasyon kurulumunda birlikte gözden geçirmenizi öneririz.',
      },
      {
        q: 'İade gelen ürün hemen tekrar satışa çıkar mı?',
        a: 'Hayır. İade barkodla kabul edilir ve önce karantinaya alınır. Kontrol edilip uygun bulunduğunda satılabilir stoğa geçer; kusurlu ürün satışa kapalı kalır.',
      },
    ],
    rehber: {
      baslik: 'Excel ile stok takibinden programa geçiş',
      url: '/rehber/excel-ile-stok-takibi',
    },
    guncelleme: '2026-12-23',
  },
  {
    slug: 'on-premise-depo-programi',
    ad: 'On-Premise Depo Programı',
    onPremise: true,
    title: 'On-Premise Depo Programı — Kendi Sunucunuza Kurulum',
    description:
      'On-premise depo programı: Depo Live kendi sunucunuza kurulur, veriniz şirket içinde kalır. Bulut sürümü de var. İhtiyacınızı yazın, teklif hazırlayalım.',
    h1: 'On-premise depo programı: Depo Live kendi sunucunuzda.',
    ozet:
      'Verisini şirket dışına çıkarmak istemeyen işletmeler için Depo Live kendi sunucunuza kurulur. Bulut sürümüyle aynı depo yönetim sistemidir: mal kabul, raf yerleştirme, sayım, toplama ve sevkiyat. Fark, programın ve veritabanının nerede çalıştığıdır.',
    gorsel: { src: '/depo-live-shots/4.jpg', alt: 'Kendi sunucusunda çalışan depo programı: 2D raf haritası ekranı' },
    bolumler: [
      {
        baslik: 'On-premise ne demek?',
        paragraflar: [
          'On-premise (yerinde kurulum), yazılımın sağlayıcının bulutunda değil, işletmenin kendi sunucusunda çalışmasıdır. Sunucu şirket binasında ya da kiraladığınız bir veri merkezinde olabilir. Programa kimin hangi ağdan erişeceğine siz karar verirsiniz.',
        ],
      },
      {
        baslik: 'Bulut mu, kendi sunucunuz mu?',
        paragraflar: [
          'İki seçenekte de aynı programı kullanırsınız. Seçimi veri politikanız, bilgi işlem ekibiniz ve bütçe biçiminiz belirler.',
        ],
        maddeler: [
          'Başlangıç: bulutta aynı gün başlarsınız, kendi sunucunuzda önce kurulum planlanır',
          'Veri: bulutta bizim sunucumuzda, on-premise kurulumda sizin sunucunuzda durur',
          'Yedek: bulutta gecelik yedek bizdedir, on-premise kurulumda yedek düzeni sizin sunucunuza göre kurulur',
          'Ücret: bulutta aylık abonelik, on-premise kurulumda ihtiyaca göre teklif',
        ],
      },
      {
        baslik: 'Kimler kendi sunucusunu tercih eder?',
        maddeler: [
          'Şirket politikası gereği stok ve müşteri verisini dışarıda tutamayanlar',
          'Kendi bilgi işlem ekibi ve sunucusu olan üretici ve dağıtıcılar',
          'Programa yalnız şirket ağından erişilmesini isteyenler',
          'Aylık abonelik yerine proje bazlı satın alma yapan kurumlar',
        ],
        paragraflar: [
          'Bu maddelerden hiçbiri sizi anlatmıyorsa bulut sürüm daha hızlı ve daha ekonomik başlangıçtır.',
        ],
      },
      {
        baslik: 'Kurulum nasıl ilerler?',
        paragraflar: ['Önce ihtiyacı konuşur, sonra teklif veririz. Teklif onaylanmadan ücret doğmaz.'],
        maddeler: [
          'Görüşme: depo, kullanıcı ve ürün sayısı ile mevcut sunucu bilgisi alınır',
          'Teklif: kurulum, destek ve güncelleme kapsamı yazılı olarak iletilir',
          'Kurulum: program ve veritabanı sunucunuza kurulur, erişim ve yedek ayarlanır',
          'Aktarım: ürün ve stok listeleri Excel’den içe alınır, kullanıcılar tanımlanır',
        ],
      },
      {
        baslik: 'İnternet gerekir mi?',
        paragraflar: [
          'Program şirket ağınızdaki sunucudan çalışır. e-İrsaliye, pazaryeri ve kargo gibi dış servislere bağlanan özellikler içinse sunucunun internete çıkabilmesi gerekir. Hangi özelliklere ihtiyacınız olduğunu görüşmede netleştiririz.',
        ],
      },
      {
        baslik: 'Önce bulutta deneyin, sonra karar verin',
        paragraflar: [
          'Kurulum kararı vermeden önce programı bulutta 14 gün ücretsiz kullanabilirsiniz. Kendi ürünlerinizle deneyin, ekibiniz ekranları görsün; ardından bulutta devam etmeyi ya da kendi sunucunuza kurulumu seçin.',
        ],
      },
    ],
    sss: [
      {
        q: 'On-premise kurulumun fiyatı ne kadar?',
        a: 'Sabit bir liste fiyatı yoktur. Kullanıcı ve depo sayısı, sunucu durumu, destek kapsamı ve istenen entegrasyonlara göre teklif hazırlanır. Teklif ücretsizdir.',
      },
      {
        q: 'Bulut sürümle özellik farkı var mı?',
        a: 'Hayır, aynı programdır. Yalnız dış servislere bağlanan özellikler (e-İrsaliye, pazaryeri, kargo) için sunucunuzun internete çıkması gerekir.',
      },
      {
        q: 'Sunucum yok, yine de kurulum yapılabilir mi?',
        a: 'Evet. İhtiyacınıza uygun sunucu özelliklerini birlikte belirleriz; sunucuyu siz satın alabilir ya da kiralayabilirsiniz. Sunucuyla uğraşmak istemiyorsanız bulut sürüm bu işi tamamen üzerinizden alır.',
      },
      {
        q: 'Verilere kim erişir?',
        a: 'Veritabanı sizin sunucunuzda durur ve erişimi siz yönetirsiniz. Destek için bağlanmamız gerektiğinde bu, sizin izninizle ve sizin belirlediğiniz yöntemle yapılır.',
      },
    ],
    rehber: {
      baslik: 'WMS nedir? Depo yönetim sistemi rehberi',
      url: '/rehber/wms-nedir',
    },
    guncelleme: '2026-12-23',
  },
];

export function cozumSayfasiBul(slug) {
  return cozumListesi.find((s) => s.slug === slug);
}
