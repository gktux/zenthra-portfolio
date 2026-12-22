// Yerel SEO: il bazli depo programi sayfalari (/depo-programi/[il]).
// Her ilin metni o ilin ticaret ve sanayi yapisina gore ayri yazilir. Yalniz il adi
// degisen kopya sayfa EKLENMEZ: Google bunlari "doorway" sayar ve tum siteyi etkiler.
// Kurulum uzaktan yapilir; ofis yalniz Samsun'dadir, baska ilde ofis varmis gibi yazilmaz.

const SEKTOR = {
  gida: { url: '/sektorler/gida-toptan-dagitim', baslik: 'Gıda toptancısı depo programı' },
  uretim: { url: '/sektorler/uretim-fabrika', baslik: 'Fabrikalar için stok ve depo' },
  lojistik: { url: '/sektorler/lojistik-depo', baslik: 'Lojistik ve 3PL depo yönetimi' },
  insaat: { url: '/sektorler/insaat-taahhut', baslik: 'İnşaat malzeme deposu takibi' },
  eticaret: { url: '/e-ticaret-depo-programi', baslik: 'E-ticaret depo programı' },
};

export const depoIller = {
  istanbul: {
    ad: 'İstanbul', de: 'İstanbul’da', sektor: 'eticaret',
    yapi: [
      'İstanbul’da bir işletmenin malı çoğu zaman tek adreste durmaz: mağaza Merter’de veya Laleli’de, ana depo Hadımköy ya da Esenyurt’ta, ikinci depo Anadolu yakasında Tuzla veya Dudullu’da olabilir. Yakalar arası bir transfer yarım gün sürdüğü için “diğer depoda vardır” tahmini pahalıya mal olur.',
      'Depo ve mağaza kirası metrekare başına yüksek olduğundan boş duran raf da, satmayan ürün de doğrudan maliyettir. Depo Live tüm lokasyonların stokunu tek ekranda gösterir, yoldaki transferi ayrı tutar ve uzun süredir hareket görmeyen ürünleri raporlar.',
    ],
    maddeler: ['İki yakadaki depolar ve mağaza için tek stok ekranı', 'Yoldaki malı ayrı gösteren depolar arası transfer', 'Trendyol ve Hepsiburada siparişlerini mağaza stokundan ayırmadan yönetme', 'Doluluk oranını gösteren raf haritası'],
    sss: [
      { q: 'Avrupa ve Anadolu yakasındaki depolarımı birlikte takip edebilir miyim?', a: 'Evet. Her depo ayrı tanımlanır, stok tek ekranda görünür. Yakalar arasında yola çıkan mal karşı depoda kabul edilene kadar “transferde” görünür, iki depoda birden sayılmaz.' },
      { q: 'İstanbul’daki işletmeme kurulum için gelmeniz gerekiyor mu?', a: 'Hayır. Program tarayıcıdan ve telefondan çalışır; kurulum ve eğitim uzaktan yapılır. Yerinde çalışma isterseniz ayrıca planlanır ve fiyatlandırılır.' },
    ],
  },
  ankara: {
    ad: 'Ankara', de: 'Ankara’da', sektor: 'uretim',
    yapi: [
      'OSTİM ve İvedik’te binlerce işletme yedek parça, makine, hırdavat ve medikal malzemeyle çalışır. Bu işlerin ortak sorunu birbirine çok benzeyen kodlardır: bir rakam farkla yanlış parça gider, iade masrafı kârı siler. Barkod okutulan depoda ürün ezbere değil, kod doğrulanarak çıkar.',
      'Kamu kurumlarına ve büyük yüklenicilere iş yapan firmalarda ayrıca izlenebilirlik istenir: hangi seri numarası, hangi irsaliyeyle, kime teslim edildi? Depo Live seri ve parti numarasını hareket geçmişinde tutar; Sincan veya Kahramankazan’daki ikinci deponun stoku da aynı kayıtta görünür.',
    ],
    maddeler: ['Benzer kodlu yedek parçada barkodla doğrulama', 'Seri numarası ve parti bazında teslimat geçmişi', 'Merkez depo ve atölye deposunun ayrı izlenmesi', 'Kritik seviyenin altına düşen parça listesi'],
    sss: [
      { q: 'OSTİM’de yedek parça satıyorum, on binlerce kodum var. Program kaldırır mı?', a: 'Evet. Büyüme paketi 15.000, Profesyonel paket 100.000 ürün kartını kapsar. Mevcut listeniz Excel şablonuyla toplu aktarılır.' },
      { q: 'Seri numarasıyla kime ne sattığımı bulabilir miyim?', a: 'Evet. Seri numarası girişte ve çıkışta kaydedilir; aradığınızda ürünün hangi belgeyle, hangi tarihte çıktığı görünür.' },
    ],
  },
  izmir: {
    ad: 'İzmir', de: 'İzmir’de', sektor: 'gida',
    yapi: [
      'İzmir’in deposu çoğunlukla limana bakar. Alsancak ve Aliağa üzerinden çıkan yüklerde kuru incir, üzüm, zeytinyağı ve işlenmiş gıda önemli yer tutar; alıcı parti numarası sorar, tarih ister. Partisi karışan bir palet, konteynerin tamamını geciktirebilir.',
      'Atatürk OSB, Kemalpaşa ve Torbalı’daki üretim ve dağıtım depolarında ise hammadde, ambalaj ve mamul aynı çatı altında durur. Depo Live her partiyi son kullanma tarihiyle tutar, çıkışta tarihi yakın olanı önerir ve hangi partinin hangi sevkiyata gittiğini kaydeder.',
    ],
    maddeler: ['İhracat partisinin hangi sevkiyata gittiğini gösteren kayıt', 'Son kullanma tarihine göre çıkış (FEFO)', 'Ambalaj, hammadde ve mamul için ayrı bölgeler', 'Sevkiyatta barkodla palet ve koli kontrolü'],
    sss: [
      { q: 'İhracat yüklemesinde parti numarasını geriye doğru takip edebilir miyim?', a: 'Evet. Parti numarası mal kabulde girilir, toplama ve sevkiyatta okutulur. Sonradan parti arandığında hangi sevkiyatlarla çıktığı listelenir.' },
      { q: 'Kuru gıda deposunda son kullanma tarihini sistem mi kontrol eder?', a: 'Çıkışta tarihi en yakın parti önerilir, süresi yaklaşan ürünler uyarı listesine düşer. Kararı yine depo sorumlusu verir.' },
    ],
  },
  bursa: {
    ad: 'Bursa', de: 'Bursa’da', sektor: 'uretim',
    yapi: [
      'Bursa’da otomotiv yan sanayi firmaları ana sanayiye dar teslim aralıklarıyla çalışır. DOSAB, NOSAB ve Bursa OSB’deki bir tedarikçinin deposunda eksik çıkan tek kasa, karşı tarafta hattı durdurabilir. Sevkiyat öncesi her kasanın okutulması bu yüzden formalite değil, sigortadır.',
      'İnegöl’de mobilya, merkezde tekstil depoları farklı bir sorunla uğraşır: aynı ürünün rengi, kumaşı ve ölçüsü değişir. Her çeşit ayrı ürün kartı ve barkodla tutulduğunda “rengi yanlış gitti” iadesi azalır. Takım halindeki mobilyanın eksik kolisi de araç yola çıkmadan fark edilir.',
    ],
    maddeler: ['Sevkiyatta kasa kasa barkod kontrolü', 'Renk, kumaş ve ölçü için ayrı ürün kartı', 'Hammadde ve mamul deposunun ayrı izlenmesi', 'Eksik koliyi araç çıkmadan gösteren toplama listesi'],
    sss: [
      { q: 'Otomotiv yan sanayi deposunda parti takibi yapılabiliyor mu?', a: 'Evet. Parti numarası mal kabulde kaydedilir ve sevkiyata kadar izlenir. Bir partide sorun çıkarsa hangi müşteriye gittiği görülür.' },
      { q: 'Mobilyada bir ürün birden fazla koliyle gidiyor, nasıl takip edilir?', a: 'Her koliyi ayrı ürün kartı ve barkodla tanımlayabilirsiniz. Toplama sırasında okutulmayan koli siparişte eksik görünür.' },
    ],
  },
  kocaeli: {
    ad: 'Kocaeli', de: 'Kocaeli’de', sektor: 'lojistik',
    yapi: [
      'Gebze, Dilovası ve Körfez hattı Türkiye’nin en yoğun üretim ve lojistik koridorlarındandır. Limanlara ve otoyola yakınlık nedeniyle birçok depo kendi malını değil, başkasının malını tutar. Aynı koridorda iki müşterinin benzer ürünü durduğunda stokun kime ait olduğu kâğıtla yönetilemez.',
      'Kimya, boya ve plastik hammaddesi depolayan firmalarda parti ve tarih bilgisi de zorunludur. Depo Live paleti adresine göre tutar, hangi partinin hangi rafta olduğunu gösterir ve gelen aracın irsaliyesiyle sayılan miktar arasındaki farkı kabul anında ortaya çıkarır.',
    ],
    maddeler: ['Palet ve raf adresi bazında yerleşim', 'Araç kabulünde irsaliye ile sayılan miktar farkı', 'Kimyasal ve hammaddede parti ve tarih kaydı', 'Boş ve dolu rafları gösteren depo haritası'],
    sss: [
      { q: 'Gebze’deki depomda birkaç firmanın malını tutuyorum, ayırabilir miyim?', a: 'Evet. Mallar ayrı depo veya bölge altında tutulup ayrı raporlanabilir. Depo yapınıza uygun kurguyu demo görüşmesinde birlikte belirleriz.' },
      { q: 'Tır geldiğinde mal kabul ne kadar sürer?', a: 'Süre kalem sayısına bağlıdır. Barkodlu ürünlerde koli okutulur, miktar girilir; kâğıda yazıp sonra bilgisayara geçirme adımı ortadan kalkar.' },
    ],
  },
  antalya: {
    ad: 'Antalya', de: 'Antalya’da', sektor: 'gida',
    yapi: [
      'Antalya’da depo temposunu sezon belirler. Otellere gıda, içecek, temizlik ve tekstil malzemesi veren dağıtıcılar nisan ile ekim arasında kışın birkaç katı sevkiyat yapar. Sezonluk işe giren personelin ürünleri ve rafları ezberleyecek zamanı olmaz; telefonu okutan yeni eleman ilk günden doğru rafa gider.',
      'Belek, Side, Kemer ve Alanya’ya aynı sabah araç çıkaran bir depoda siparişlerin birlikte toplanması zaman kazandırır. Sezon sonunda kalan ürünün tarihi de önemlidir: Depo Live süresi yaklaşan malı listeler, böylece kışa ölü stok devredilmez.',
    ],
    maddeler: ['Sezonluk personel için telefonla yönlendirmeli toplama', 'Aynı turda birden fazla otel siparişini toplama (dalga)', 'Yaklaşan son kullanma tarihleri listesi', 'Sezon başı ve sonu için hızlı barkodlu sayım'],
    sss: [
      { q: 'Yalnız sezonda yoğunuz, paketi sonra düşürebilir miyim?', a: 'Aylık abonelikte uzun süreli taahhüt yoktur. Sezon bitince paket değişikliği için bize yazmanız yeterli; verileriniz korunur.' },
      { q: 'Otel siparişlerini bölgelere göre toplayabilir miyim?', a: 'Evet. Siparişleri seçip aynı dalgaya alabilirsiniz; toplama listesi raf sırasına göre çıkar, sonra siparişlere ayrılır.' },
    ],
  },
  konya: {
    ad: 'Konya', de: 'Konya’da', sektor: 'uretim',
    yapi: [
      'Konya’da tarım makinesi, döküm ve otomotiv yedek parça üreticileri geniş ürün yelpazesiyle çalışır. Bir pulluğun ya da mibzerin yedek parçası yıllar sonra bile istenir; bu yüzden depolarda az satan ama bulunması gereken binlerce kalem durur. Hangi rafta olduğunu tek bir ustanın bildiği parça, o usta izne çıkınca yok sayılır.',
      'Un, bakliyat ve şekerli mamul tarafında ise parti ve tarih öne çıkar. Depo Live iki düzeni birlikte yürütür: yedek parçada raf adresi ve seri numarası, gıdada parti ve son kullanma tarihi. Hasat ve ekim dönemindeki talep artışı için kritik stok seviyesi önceden ayarlanabilir.',
    ],
    maddeler: ['Az satan yedek parçada kalıcı raf adresi', 'Bayi siparişlerini raf sırasına göre toplama', 'Ekim ve hasat dönemi öncesi kritik stok listesi', 'Un ve bakliyatta parti takibi'],
    sss: [
      { q: 'Tarım makinesi yedek parçasında stok sayımını depoyu kapatmadan yapabilir miyiz?', a: 'Evet. Raf raf sayım açılır, sayılmayan raflarda çalışma sürer. Farklar yönetici onayından sonra stoğa işlenir.' },
      { q: 'Konya OSB’de internetin zayıf olduğu depoda çalışır mı?', a: 'Program bulutta çalıştığı için depo içinde internet gerekir. Kapsama zayıfsa depoya kablosuz erişim noktası eklenmesini öneririz.' },
    ],
  },
  adana: {
    ad: 'Adana', de: 'Adana’da', sektor: 'gida',
    yapi: [
      'Adana’da sıcak uzun sürer; gıda, içecek ve tarım ilacı depolarında ürünün rafta bekleme süresi başka illere göre daha kritik bir konudur. Önce giren malın arkada unutulması, fire olarak geri döner. Çıkış sırasını personelin hafızasına değil tarihe bağlamak bu kaybı azaltır.',
      'Hacı Sabancı OSB’deki tekstil, plastik ve gıda üreticileri ile şehir içindeki toptancılar aynı depoda hem koli hem adet satar. Depo Live’da koli ve adet çevrimi ürün kartında tanımlıdır; kolisi açılan üründe stok şaşmaz. Çukurova’daki ilçelere çıkan araçların yükü de barkodla doğrulanır.',
    ],
    maddeler: ['Koli ve adet satışında otomatik birim çevrimi', 'Tarihi yakın ürünü önce çıkaran kural', 'Tarım ilacı ve gübrede parti kaydı', 'Araç yüklemesinde barkod kontrolü'],
    sss: [
      { q: 'Aynı ürünü hem koli hem adet satıyorum, stok karışır mı?', a: 'Hayır. Kolide kaç adet olduğu ürün kartında tanımlanır; hangi birimle satarsanız satın stok aynı birime çevrilerek düşer.' },
      { q: 'Tarım ilacı bayisiyim, son kullanma tarihini takip edebilir miyim?', a: 'Evet. Her parti son kullanma tarihiyle tutulur ve süresi yaklaşanlar listelenir. Resmî bildirim yükümlülükleri ise ayrıca kendi sistemlerinden yürütülür.' },
    ],
  },
  gaziantep: {
    ad: 'Gaziantep', de: 'Gaziantep’te', sektor: 'uretim',
    yapi: [
      'Gaziantep’te makine halısı, iplik, ambalaj ve gıda üretimi yan yana büyür ve üretimin önemli bölümü ihracata gider. Halıda desen, renk ve ebat birleşince tek koleksiyon yüzlerce stok kalemine dönüşür. Rulo ve balyaları göz kararı ayırmak, konteyner açıldığında fark edilen hataların başlıca nedenidir.',
      'Kuruyemiş, bulgur, makarna ve baklava malzemesi tarafında ise tazelik ve parti konuşulur. Depo Live her desen ve ebadı ayrı barkodla, her gıda partisini ayrı tarihle tutar. İhracat yüklemesinde okutulan her koli listeden düşer; eksik, kapı kapanmadan görünür.',
    ],
    maddeler: ['Desen, renk ve ebat bazında ayrı stok', 'Konteyner yüklemesinde koli koli kontrol', 'Kuruyemiş ve baklagilde parti ve tarih takibi', 'Fabrika ve şehir içi satış deposunun birlikte izlenmesi'],
    sss: [
      { q: 'Halıda desen ve ebatları ayrı ayrı takip edebilir miyim?', a: 'Evet. Her desen ve ebat kombinasyonu ayrı ürün kartı ve barkodla tanımlanır. Liste Excel ile toplu yüklenebilir.' },
      { q: 'Gaziantep’teki fabrika ile başka şehirdeki satış deposu aynı sistemde olur mu?', a: 'Evet. İki depo aynı hesapta tanımlanır, aralarındaki sevkiyat transfer olarak izlenir.' },
    ],
  },
  kayseri: {
    ad: 'Kayseri', de: 'Kayseri’de', sektor: 'uretim',
    yapi: [
      'Kayseri mobilya, yatak ve metal eşya üretiminde Türkiye’nin öne çıkan şehirlerindendir. Bu ürünler hacimlidir: yatak ya da koltuk takımı deponun en değerli kaynağını, yani boş alanı tüketir. Nerede yer olduğunu bilmeden kabul yapan depoda mal koridora iner, sonra bulunamaz.',
      'Kayseri OSB’den bayilere çıkan araçlarda bir takımın tek kolisi eksik kaldığında montaj ekibi boşa gider. Depo Live raf ve bölge doluluğunu gösterir, sipariş toplanırken bütün koliler okutulmadan işi tamamlanmış saymaz. Çelik eşya ve kablo gibi ağır kalemler için de raf adresi tutulur.',
    ],
    maddeler: ['Hacimli üründe bölge ve raf doluluğu', 'Takım ve çok kolili ürünlerde eksik koli kontrolü', 'Bayi siparişine ayrılan malın rezerve edilmesi', 'Mamul deposunda kör sayım'],
    sss: [
      { q: 'Bayiye ayırdığım mal başkasına satılmasın istiyorum, mümkün mü?', a: 'Evet. Sipariş onaylandığında miktar rezerve edilir ve satılabilir stoktan düşer. Ekranda fiziksel ve müsait stok ayrı görünür.' },
      { q: 'Yatak gibi rafa girmeyen ürünler için adres verilebilir mi?', a: 'Evet. Adres raf olmak zorunda değildir; zemin bölgesi veya koridor da adres olarak tanımlanır.' },
    ],
  },
  mersin: {
    ad: 'Mersin', de: 'Mersin’de', sektor: 'lojistik',
    yapi: [
      'Mersin’de depoculuk liman ritmiyle yaşar. Gemi geldiğinde birkaç gün içinde çok sayıda konteyner boşalır, sonra iş yavaşlar. Yoğun günlerde kâğıda yazılan sayımlar birbirine karışır, bekleme ücreti işlemeye başlar. Boşaltma sırasında koli ve paletin doğrudan telefonla kaydedilmesi bu karmaşayı azaltır.',
      'Bakliyat, narenciye ve kuru gıda ticareti yapan firmalar aynı ürünü farklı menşe ve partilerle tutar. Mersin-Tarsus OSB’deki üreticilerde ise hammadde ile mamul ayrılır. Depo Live partileri birbirine karıştırmadan aynı depoda yönetir ve kalan miktarı parti bazında verir.',
    ],
    maddeler: ['Konteyner boşaltırken telefonla kayıt', 'Aynı üründe menşe ve parti ayrımı', 'Parti bazında kalan miktar raporu', 'Liman deposu ile şehir deposu arasında transfer'],
    sss: [
      { q: 'Aynı nohudu iki farklı partiyle tutuyorum, ayrı görünür mü?', a: 'Evet. Ürün kartı aynı kalır, partiler ayrı satırda durur. Çıkışta hangi partiden verildiği kaydedilir.' },
      { q: 'Konteyner boşaltırken birden fazla kişi aynı anda okutabilir mi?', a: 'Evet. Paketinizdeki kullanıcı sayısı kadar kişi kendi telefonuyla aynı kabulde çalışabilir.' },
    ],
  },
  denizli: {
    ad: 'Denizli', de: 'Denizli’de', sektor: 'eticaret',
    yapi: [
      'Denizli ev tekstilinin merkezidir: havlu, bornoz ve nevresim hem yurt dışına koli koli, hem internetten tek tek satılır. Aynı deponun bir köşesinde ihracat paleti hazırlanırken diğer köşesinde günde yüzlerce küçük paket çıkar. İki işin stoku ayrılmazsa pazaryerinde satılan havlu, ihracat paletinden eksilir.',
      'Depo Live siparişe ayrılan miktarı rezerve eder ve pazaryeri siparişlerini toplu toplamaya uygun hale getirir. Renk, gramaj ve ölçü farkı barkodla ayrılır. Babadağ ve Buldan gibi üretim noktalarından gelen fason mal da kabulde sayılarak kayda girer.',
    ],
    maddeler: ['İhracat ve internet siparişi için rezerve stok', 'Trendyol ve Hepsiburada siparişlerini tek listede toplama', 'Renk, gramaj ve ölçü ayrımı', 'Fason üreticiden gelen malın kabul kontrolü'],
    sss: [
      { q: 'İhracat siparişi için ayırdığım havlular pazaryerinde satılır mı?', a: 'Sipariş onaylandığında miktar rezerve edilir ve satılabilir stoktan düşer. Böylece aynı mal iki kez satılmaz.' },
      { q: 'Günde yüzlerce küçük paket çıkarıyorum, tek tek mi toplanır?', a: 'Hayır. Siparişler dalga halinde birleştirilir; ürünler raf sırasıyla bir turda toplanır, sonra siparişlere ayrılır.' },
    ],
  },
  eskisehir: {
    ad: 'Eskişehir', de: 'Eskişehir’de', sektor: 'uretim',
    yapi: [
      'Eskişehir sanayisinde havacılık, raylı sistem, beyaz eşya ve makine parçası üretimi ağırlıktadır. Bu alanlarda parçanın kendisi kadar geçmişi de değerlidir: hangi partiden, hangi tedarikçiden geldi, hangi işe verildi? Cevap defterde aranıyorsa denetim günü zor geçer.',
      'Eskişehir OSB’deki işletmelerde depo genellikle üretimin yanındadır ve malzeme gün içinde defalarca girip çıkar. Depo Live her hareketi yapan kişi ve saatle kaydeder. Atölyeye verilen malzeme kayıtsız çıkmadığı için ay sonu sayımında açıklanamayan fark azalır.',
    ],
    maddeler: ['Parça için tedarikçi ve parti geçmişi', 'Atölyeye verilen malzemenin kişi ve saatle kaydı', 'Seri numaralı parçada giriş-çıkış izi', 'Raf bazında dönemsel sayım'],
    sss: [
      { q: 'Kimin hangi malzemeyi aldığını görebilir miyim?', a: 'Evet. Her hareket kullanıcı, tarih ve saatle kaydedilir. Bunun için her çalışanın kendi kullanıcısıyla giriş yapması gerekir.' },
      { q: 'Denetimde geriye dönük hareket dökümü alabilir miyim?', a: 'Evet. Ürün, parti veya tarih aralığına göre hareket geçmişi listelenir ve dışa aktarılır.' },
    ],
  },
  tekirdag: {
    ad: 'Tekirdağ', de: 'Tekirdağ’da', sektor: 'uretim',
    yapi: [
      'Çorlu, Çerkezköy ve Ergene hattında tekstil, deri, kimya ve ilaç üreten fabrikalar yan yanadır. Birçoğunun merkezi İstanbul’dadır: karar orada verilir, mal burada durur. Merkezin fabrikayı arayıp stok sorması günün sıradan işidir ve verilen rakam telefonu kapatırken eskimiş olur.',
      'Bulut tabanlı bir depo sisteminde İstanbul’daki satış ekibi Çerkezköy deposunun stokunu o anki haliyle görür. Boya, kimyasal ve iplikte parti farkı kaliteyi etkilediği için Depo Live çıkışta hangi partinin verildiğini de kaydeder. Kapaklı ve Ergene’deki ek depolar aynı hesaba bağlanır.',
    ],
    maddeler: ['İstanbul merkezden fabrika stokunu canlı görme', 'İplik, boya ve kimyasalda parti ayrımı', 'Fabrika ve ek depo arasında transfer kaydı', 'Yetkiye göre ayrılmış kullanıcı ekranları'],
    sss: [
      { q: 'Merkezimiz İstanbul’da, depo Çorlu’da. İkisi aynı anda kullanabilir mi?', a: 'Evet. Program tarayıcıdan açılır; merkez ve depo aynı veriyi eş zamanlı görür. Ayrı sunucu veya VPN gerekmez.' },
      { q: 'Satış ekibi stoğu görsün ama değiştirmesin istiyorum.', a: 'Kullanıcılara rol verilir. Stok hareketi yapma yetkisi olmayan kullanıcı yalnızca görüntüler.' },
    ],
  },
  manisa: {
    ad: 'Manisa', de: 'Manisa’da', sektor: 'uretim',
    yapi: [
      'Manisa OSB elektronik ve beyaz eşya üretimiyle, bu üretimi besleyen çok sayıda plastik, metal ve ambalaj tedarikçisini aynı bölgede toplar. Tedarikçi deposu küçük ama hızlıdır: günde birkaç sevkiyat yapılır, her biri belirli bir üretim saatine yetişmek zorundadır.',
      'Alaşehir ve Salihli’de kuru üzüm, Akhisar’da zeytin işleyen firmalar ise mevsimlik alım yapar ve malı aylarca depoda tutar. Kısa sürede giren yüzlerce partinin hangi üreticiden geldiği baştan kaydedilmezse sonradan ayıklanamaz. Depo Live iki tempoya da aynı mal kabul ekranıyla cevap verir.',
    ],
    maddeler: ['Günde birkaç sevkiyat için hızlı toplama listesi', 'Mevsimlik alımda parti bazında kabul', 'Kasa, palet ve ambalaj stoku', 'Sevkiyata hazır mal için ayrı bölge'],
    sss: [
      { q: 'Hasatta kısa sürede çok mal alıyoruz, kabul yavaşlar mı?', a: 'Parti bilgisi kabul anında girilir ve etiketi basılır. Birden fazla kişi aynı anda kabul yapabildiği için iş bölünebilir.' },
      { q: 'Boş kasa ve paletleri de takip edebilir miyim?', a: 'Evet. Kasa ve palet ayrı ürün kartı olarak tanımlanıp giriş-çıkışı izlenebilir.' },
    ],
  },
  sakarya: {
    ad: 'Sakarya', de: 'Sakarya’da', sektor: 'uretim',
    yapi: [
      'Sakarya’da otomotiv ana sanayi ve yan sanayi, Arifiye ve Hendek çevresindeki sanayi bölgelerinde yoğunlaşır. İstanbul ile Ankara arasındaki konumu nedeniyle dağıtım firmaları da burada ara depo tutar. Ara depoda mal uzun kalmaz; asıl mesele hızlı kabul ve hatasız yeniden sevktir.',
      'Kısa süreli duran malda raf adresi atlanır, “kapının yanındaydı” denir ve akşam vardiyası aynı malı arar. Depo Live kabulde yer önerir, vardiya değişse de ürünün yeri kayıtta kalır. Fındık ve gıda tarafında parti ve tarih takibi aynı ekrandan yapılır.',
    ],
    maddeler: ['Vardiya değişiminde kaybolmayan raf kaydı', 'Kabulde yerleştirme önerisi', 'Hızlı devreden malda aynı gün sevkiyat', 'Fındık ve gıdada parti takibi'],
    sss: [
      { q: 'Üç vardiya çalışıyoruz, herkes aynı telefonu kullanabilir mi?', a: 'Telefon paylaşılabilir ama her çalışanın kendi hesabıyla giriş yapması gerekir. Böylece hareketi kimin yaptığı doğru görünür.' },
      { q: 'Aynı gün gelip aynı gün çıkan malı rafa koymak zorunda mıyım?', a: 'Hayır. Sevkiyat bölgesi adres olarak tanımlanır ve mal doğrudan oraya kabul edilebilir.' },
    ],
  },
  samsun: {
    ad: 'Samsun', de: 'Samsun’da', sektor: 'gida', yerel: true,
    yapi: [
      'Depo Live Samsun’da, Zenthra Bilişim tarafından geliştirilir; ofisimiz Atakum’dadır. Samsun’daki işletmelerle yüz yüze görüşebiliyor, deponuzu yerinde görüp raf düzenini birlikte planlayabiliyoruz. Yazılımı yapan ekiple doğrudan konuşursunuz, arada bayi yoktur.',
      'Samsun, limanı ve karayolu bağlantısıyla Karadeniz’in dağıtım merkezidir. Şehirdeki toptancılar Ordu’dan Sinop’a, Amasya’dan Tokat’a mal gönderir. Tekkeköy’deki sanayi bölgelerinde medikal alet, gıda ve metal üretimi yapılır; Bafra ve Çarşamba’da pirinç, fındık ve sebze ticareti öne çıkar. Bu çeşitlilik hem seri numarası hem son kullanma tarihi tutabilen bir sistem ister.',
    ],
    maddeler: ['Atakum’daki ofisimizden yerinde görüşme ve destek', 'Çevre illere çıkan araçlarda yükleme kontrolü', 'Medikal üründe seri ve parti takibi', 'Pirinç, fındık ve gıdada tarihe göre çıkış'],
    sss: [
      { q: 'Samsun’da depomuza gelip programı gösterebilir misiniz?', a: 'Evet. Samsun merkez ve ilçelerinde randevuyla yerinde görüşme yapabiliyoruz. Formu doldurun ya da telefonla arayın.' },
      { q: 'Kutlukent’te toptancıyım, çevre illere sevkiyatı da takip edebilir miyim?', a: 'Evet. Sevkiyat, irsaliye ve araç yüklemesi sistemde kaydedilir; hangi ürünün hangi müşteriye çıktığı görünür.' },
    ],
  },
  ordu: {
    ad: 'Ordu', de: 'Ordu’da', sektor: 'gida',
    yapi: [
      'Ordu’da depo deyince akla önce fındık gelir. Ağustos ve eylülde alınan ürün randımanına, rutubetine ve üreticisine göre ayrılır, sonra aylarca bekler. Çuval sayısı defterde, randıman ayrı bir kâğıtta tutulduğunda hangi istifin hangi alıma ait olduğu kışın tartışma konusu olur.',
      'Altınordu, Ünye ve Fatsa’daki gıda, içecek ve inşaat malzemesi toptancıları ise sahil boyunca ve yüksek ilçelere dağıtım yapar. Kışın yolu kapanan bir ilçeye eksik mal göndermek ikinci sefer demektir. Depo Live alımları parti olarak ayırır, sevkiyatta yüklenen her kalemi okutarak doğrular.',
    ],
    maddeler: ['Fındık alımlarını parti ve istif bazında ayırma', 'Hangi partiden ne kadar kaldığını gösteren rapor', 'Yüksek ilçelere sevkiyatta eksik yük kontrolü', 'Samsun’daki ekibimizden destek'],
    sss: [
      { q: 'Fındığı üreticiye göre ayrı ayrı takip edebilir miyim?', a: 'Her alım ayrı parti numarasıyla kaydedilebilir. Depoda hangi partiden ne kadar kaldığı ve ne zaman çıktığı görünür.' },
      { q: 'Ordu’ya yerinde kurulum için gelir misiniz?', a: 'Kurulum uzaktan yapılır. Samsun’a yakınlık nedeniyle Ordu’da yerinde çalışma da planlanabilir; ayrıca fiyatlandırılır.' },
    ],
  },
  trabzon: {
    ad: 'Trabzon', de: 'Trabzon’da', sektor: 'insaat',
    yapi: [
      'Trabzon’da düz arazi azdır; depolar çoğu zaman küçük, çok katlı ya da birbirinden ayrı parçalar halindedir. Yer dar olunca mal arka arkaya istiflenir ve arkadaki ürün unutulur. Kat, bölge ve raf ayrı adres olarak tanımlandığında ürünü aramak yerine doğrudan yerine gidilir.',
      'Yapı malzemesi, hırdavat, gıda ve su ürünleri ticaretinin yoğun olduğu şehirde, Arsin OSB’deki üreticiler ve Doğu Karadeniz’e mal dağıtan toptancılar Rize’den Gümüşhane’ye uzanan bir alana sevkiyat yapar. Depo Live dağınık depoları tek stokta birleştirir ve hangi malın hangi katta olduğunu gösterir.',
    ],
    maddeler: ['Çok katlı depoda kat, bölge ve raf adresi', 'Birbirinden ayrı küçük depoların tek ekranda toplanması', 'Hırdavat ve yapı malzemesinde barkodsuz ürüne etiket', 'Arkada kalan eski ürünü gösteren hareketsiz stok raporu'],
    sss: [
      { q: 'Üç katlı bir depom var, katları ayrı takip edebilir miyim?', a: 'Evet. Her kat ayrı bölge olarak tanımlanır, altına raf adresleri eklenir. Ürün arandığında kat ve raf birlikte görünür.' },
      { q: 'Hırdavatta çoğu ürünün barkodu yok, ne yapacağız?', a: 'Program iç barkod üretir ve etiket basar. Küçük parçalarda etiketi ürüne değil kutuya veya göze yapıştırmak yeterlidir.' },
    ],
  },
  corum: {
    ad: 'Çorum', de: 'Çorum’da', sektor: 'uretim',
    yapi: [
      'Çorum’da leblebi, un ve yumurta gibi gıda ürünleri ile makine, tuğla ve kiremit üretimi aynı sanayi kültürünün parçasıdır. Un değirmeni ve gıda makinesi yapan firmaların deposunda binlerce ufak parça durur; bir makinenin montajı eksik tek bir rulman yüzünden bekleyebilir.',
      'Gıda tarafında ise günlük üretim aynı gün etiketlenip rafa girer. Depo Live montaj için gereken malzemenin depoda olup olmadığını önceden gösterir, gıdada her üretim gününü ayrı parti olarak tutar. Çorum OSB’den Ankara ve Samsun yönüne çıkan sevkiyatlar irsaliyesiyle birlikte kaydedilir.',
    ],
    maddeler: ['Makine montajında eksik parçayı önceden görme', 'Günlük üretimi ayrı parti olarak kaydetme', 'Küçük parçalar için göz ve kutu adresi', 'Sevkiyatla birlikte irsaliye kaydı'],
    sss: [
      { q: 'Küçük parçaları tek tek okutmak zorunda mıyız?', a: 'Hayır. Kutu veya göz barkodu okutulur, adet elle girilir.' },
      { q: 'Kritik parça azaldığında haber verir mi?', a: 'Evet. Ürün kartına kritik seviye girilir; altına düşen ürünler uyarı listesinde görünür.' },
    ],
  },
};

export const depoIlListesi = Object.entries(depoIller).map(([slug, i]) => ({ slug, ad: i.ad }));

// Yalniz ilk harfi kucultur; ozel adla baslayan madde oldugu gibi kalir.
const OZEL_AD = /^(Atakum|İstanbul)/;
const kucukBasla = (m) => (OZEL_AD.test(m) ? m : m[0].toLocaleLowerCase('tr-TR') + m.slice(1));

/** DepoSayfasi bileseninin bekledigi yapiya cevirir. */
export function depoIlSayfasi(slug) {
  const i = depoIller[slug];
  if (!i) return null;
  return {
    yol: `/depo-programi/${slug}`,
    ad: `${i.ad} Depo Programı`,
    il: i.ad,
    title: `${i.ad} Depo Programı ve Barkodlu Stok Takip Sistemi`,
    description: `${i.de} depo ve stok takibi için barkodlu depo programı: ${kucukBasla(i.maddeler[0])}, telefonla sayım ve sevkiyat. 14 gün ücretsiz deneyin.`,
    h1: `${i.ad} depo programı ve stok takip sistemi`,
    ozet: `Depo Live, ${i.ad} genelindeki toptancı, üretici ve e-ticaret depoları için barkodlu bir depo yönetim sistemidir. ${i.yerel ? 'Samsun’da geliştirilir, yerinde destek verilir.' : 'Kurulum ve eğitim uzaktan yapılır, aynı gün kullanmaya başlanır.'} Telefon kamerası el terminali olarak çalışır.`,
    gorsel: { src: '/depo-live-shots/1.jpg', alt: `${i.ad} depo programı: Depo Live panel ekranı` },
    bolumler: [
      { baslik: `${i.de} depo yönetimi neden farklı?`, paragraflar: i.yapi },
      { baslik: `${i.ad} işletmelerinin en çok kullandığı özellikler`, paragraflar: [], maddeler: i.maddeler },
      {
        baslik: 'Kullanmaya nasıl başlanır?',
        paragraflar: [i.yerel
          ? 'Hesabınızı kendiniz açıp hemen deneyebilir ya da deponuzda yerinde görüşme isteyebilirsiniz. Ürün listesi Excel’den aktarılır, raf etiketleri basılır, açılış stoku telefonla sayılır.'
          : `Hesabı kendiniz açarsınız; ${i.ad} dışından kimsenin gelmesini beklemezsiniz. Ürün listesi Excel’den aktarılır, raf etiketleri basılır, açılış stoku telefonla sayılır. Takıldığınız yerde ekran paylaşarak destek veririz.`],
      },
    ],
    sss: i.sss,
    rehber: SEKTOR[i.sektor],
  };
}
