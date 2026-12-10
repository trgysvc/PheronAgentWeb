# Gizlilik Politikası

*Yürürlük tarihi: 1 Haziran 2026 · Son güncelleme: 10 Aralık 2026*

*Bu metin İngilizce aslının çevirisidir; aralarında bir fark olursa İngilizce sürüm geçerlidir.*

Bu politika, macOS için **Pheron Agent**'ı ve onun iPhone yardımcı uygulaması **Pheron Agent Remote**'u kapsar.

**Sohbetleriniz bize gönderilmez.** Mesajlar, dosyalar, görev geçmişi — Pheron Agent'a yazdığınız hiçbir şey sunucularımıza iletilmez. İçerik Mac'inizden yalnızca buna ihtiyaç duyan bir özelliği kullandığınızda ve yalnızca o özelliğin ihtiyaç duyduğu yere çıkar: Mac'inizle eşlediğiniz bir iPhone, ajanın sizin için yaptığı bir web araması veya açtığı bir web sayfası, bağladığınız bir üçüncü taraf hizmet ya da etkinleştirdiğinizde bulut çıkarımı. Her biri aşağıda açıklanmıştır.

---

## Pheron Agent'ın Yapmadıkları

- İstemlerinizi, yanıtlarınızı veya görev geçmişinizi bize asla iletmez; aşağıda **İletilen Veriler** başlığı altında açıklananlar dışında başka kimseye de iletmez.
- Varsayılan olarak kullanım analitiği toplamaz. İsteğe bağlı anonim raporlama anahtarı **Settings → Privacy** altında bulunur ve varsayılan olarak kapalıdır.
- Reklam SDK'ları veya üçüncü taraf izleme kütüphaneleri içermez.
- Verilerinizi hiçbir üçüncü tarafa satmaz.

## Pheron Agent'ın İhtiyaç Duydukları

Pheron Agent, hesap yönetimi için **Supabase Auth**'u, kimlik doğrulama yöntemi olarak da **Apple ile Giriş Yap**'ı kullanır. Giriş yaptığınızda kimliğinizi doğrudan Apple'a doğrularsınız (Face ID, Touch ID veya parola) — Apple Kimliği bilgileriniz asla bizimle paylaşılmaz. Apple kimliğinizi Supabase'e onaylar; Supabase hesabınızı oluşturur ve uygulamaya bir oturum anahtarı verir. Supabase altyapımızda yalnızca şunlar saklanır:

- kullanıcı kimliğiniz ve Apple'ın bize verdiği e-posta adresi (**E-postamı Gizle**'yi seçtiyseniz Apple'ın gizli yönlendirme adresi) ve yalnızca Apple paylaşırsa adınız;
- bir lisansı etkinleştirdiğinizde, lisans sorularında ve aktarımlarda yardımcı olabilmemiz ve bir lisansın izin verilenden fazla Mac'te kullanılmasını önleyebilmemiz için kullanıcı kimliğinize bağlı olarak lisans anahtarınız, Lemon Squeezy etkinleştirme kimliği ve lisansı etkinleştiren Mac'in adı. Bir lisans çok fazla Mac'te etkin bulunursa ya da bu nedenle bir etkinleştirme reddedilirse bu olayı da kaydederiz (kullanıcı kimliği, lisans anahtarı, Mac adı ve etkinleştirme sayısı).

Sohbetleriniz ve dosyalarınız asla Supabase'e gönderilmez. Supabase projemiz AB'de (Frankfurt, Almanya) barındırılır.

Ayarlar'da anonim kullanım raporlamasını açarsanız, kullanım olayları (araç adları, süre, hata kodları — içerik yok) da Supabase'de, Mac'inizde oluşturulan ve hesabınıza ya da e-postanıza bağlı olmayan rastgele bir kimlik altında saklanır. Bunu istediğiniz zaman kapatabilirsiniz; veriler talep üzerine silinir.

---

## Pheron Agent'ın Yerel Olarak Sakladıkları

Pheron Agent'ın kaydettiği her şey Mac'inizde kalır:

| Veri | Konum | Amaç |
|---|---|---|
| Sohbetler | `~/Library/Application Support/PheronAgent/sessions/` | Oturum sürekliliği |
| Bellek ve özetler | `~/Library/Application Support/PheronAgent/memory/` | Oturumlar arası bağlam |
| Öğrenilmiş beceriler | `~/Library/Application Support/PheronAgent/skills/` | Kendini geliştiren prosedürler |
| Performans ölçümleri | `~/Library/Application Support/PheronAgent/telemetry/` | Cihaz üzerindeki Analytics panosu |
| Ayarlar | macOS UserDefaults | Uygulama yapılandırması |
| Lisans bilgisi | macOS Anahtar Zinciri | Lisans doğrulama |
| Eşlenmiş iPhone'lar (cihaz adı, cihaz kimliği, açık anahtar) | macOS Anahtar Zinciri (`remote.pairedDevices.v1`) | Pheron Agent Remote: hangi iPhone'ların bağlanabileceği |
| Uzaktan erişim sertifikası ve anahtarı | macOS Anahtar Zinciri (`remote.serverIdentity.v1`) | Pheron Agent Remote: iPhone bağlantısının şifrelenmesi |
| Bağladığınız hizmetlerin API anahtarları ve belirteçleri | macOS Anahtar Zinciri | Bu hizmetleri sizin adınıza kullanmak |

Sohbet geçmişinizi istediğiniz zaman **Settings → Privacy → Delete All Chat History** üzerinden silebilirsiniz.

---

## Pheron Agent Remote — iPhone Yardımcı Uygulaması (İsteğe Bağlı, Varsayılan Olarak Kapalı)

Pheron Agent Remote, Mac'inizdeki Pheron Agent'ı iPhone'unuzdan kullanmanızı sağlar. Yalnızca yerel ağınızda, iPhone'unuz ile kendi Mac'iniz arasında çalışır. **Arada bir Pheron sunucusu yoktur, hesap yoktur ve iPhone uygulaması yerel ağınızın dışında çalışmaz.**

**Mac'inizde**

- **Varsayılan olarak kapalı.** Uzaktan erişim yalnızca **Settings → AI → PheronAgent Remote (iPhone)** altında **Allow iPhone remote access**'i açtığınızda başlar; bir iPhone ancak Mac ekranınızda gösterilen kodu tarayarak eşlediğinizde bağlanabilir.
- **Yalnızca yerel ağ.** Uzaktan erişim açıkken Mac'iniz, iPhone'unuz onu bulabilsin diye kendini yerel ağınızda (Bonjour) bilgisayar adıyla duyurur. Aynı ağdaki cihazlar bu adı görebilir.
- **Eşlenmiş iPhone'a gönderilenler:** sohbet penceresinin gösterdikleri — sohbet başlıkları, mesajlar, görev ilerlemesi ve onay istekleri — ve bildirimler için kısa uyarılar (bir görevin bitip bitmediği veya onayınızı gerektirip gerektirmediği, sohbet başlığı ve yanıtın en fazla 400 karakteri).
- **Eşlenmiş bir iPhone'un yapabildikleri:** sohbet penceresiyle aynısı — mesaj göndermek, onay isteklerini yanıtlamak, bir görevi durdurmak, bir sohbeti başlatmak, seçmek, yeniden adlandırmak veya silmek.
- **Şifreleme ve kimlik doğrulama.** Her bağlantı, Mac'inizde oluşturulan bir sertifikayla TLS 1.3 kullanılarak şifrelenir; iPhone bu sertifikayı eşleme kodundaki parmak iziyle karşılaştırır. Her iPhone kimliğini, iPhone'dan hiç çıkmayan bir özel anahtarla kanıtlar (mümkün olduğunda Secure Enclave'de tutulur).
- **Saklananlar:** eşlenmiş iPhone'ların adları, kimlikleri ve açık anahtarları ile Mac'inizin uzaktan erişim sertifikası, macOS Anahtar Zinciri'nde (yukarıdaki tabloya bakın). Bir iPhone'u aynı bölümden istediğiniz zaman kaldırabilirsiniz; uzaktan erişimi kapatmak tüm bağlantıları durdurur.

**iPhone'unuzda**

- **Veri toplanmaz.** Pheron Agent Remote'ta hesap, analitik, reklam ve izleme yoktur; bize veya herhangi bir üçüncü tarafa hiçbir şey göndermez. Yalnızca eşlenmiş Mac'inizle konuşur.
- **iPhone'da saklananlar:** eşlenmiş Mac'in adı ve sertifika parmak izi ile iPhone'un kendi cihaz anahtarı (iOS Anahtar Zinciri, yalnızca bu cihaz, yedeklere dahil edilmez), görünüm tercihiniz ve — bildirimleri kurarsanız — ev Wi-Fi ağlarınızın adları (iOS ağ uzantısı ayarları). Sohbetler uygulama bağlıyken gösterilir ve iPhone'a kaydedilmez.
- **Bildirimler (isteğe bağlı).** Ev Wi-Fi ağlarınızı ekler ve bildirimlere izin verirseniz, iPhone'unuz bu ağlardayken iOS uygulama kapalı olsa bile Mac'inizle bir bağlantı sürdürür ve Mac'in uyarılarını bildirim olarak gösterir. iOS bildirim ayarlarınıza bağlı olarak bu metinler Kilit Ekranı'nda görünebilir. Ağları uygulamanın Ayarlar'ından kaldırabilir veya bildirimleri iOS Ayarlar'ından istediğiniz zaman kapatabilirsiniz.
- **İzinler.** Kamera: yalnızca eşleme kodunu taramak için. Yerel Ağ: Mac'inizi bulmak ve ona bağlanmak için. Bildirimler: yalnızca kurmayı seçerseniz.
- **Silme.** Uygulamanın Ayarlar'ındaki **Unpair This iPhone** eşlemeyi ve bildirim kurulumunu siler; uygulamayı silmek sakladığı her şeyi kaldırır. iPhone'u Mac'inizin Ayarlar'ından da kaldırın.

---

## Sohbet Arşivi (İsteğe Bağlı, Varsayılan Olarak Kapalı)

Pheron Agent, ajanın geçmiş konuşmalarla ilgili soruları ("X'e ne demiştim") yanıtlayabilmesi için isteğe bağlı olarak iMessage/SMS, WhatsApp ve/veya Mail geçmişinizi içe aktarabilir. Bu tamamen isteğe bağlıdır ve kanal kanal çalışır:

- **Artık Ayarlar'dan başlatılmıyor.** Uygulama içi içe aktarma denetimleri (önceden **Settings → Data & Privacy → Conversation Archive**) 2026-10-12'de kaldırıldı; uygulamadan Sohbet Arşivi'ne artık yeni bir şey aktarılmaz. Daha önce aktarılmış özetler ve profiller siz silene kadar yerel veritabanınızda kalır (aşağıdaki Veri Silme bölümüne bakın). Önceki içe aktarma kanal başına isteğe bağlıydı (iMessage/SMS, WhatsApp, Mail), yalnızca ayrı bir **Import** düğmesine basıldığında başlıyordu ve 3, 6 veya 9 ayı kapsıyordu.
- **Yalnızca yerel.** Bu kaynaklardan okunan hiçbir şey hiçbir yere iletilmez. Tüm özetleme cihaz üzerinde, yerel modelle yapılır — sohbet için Bulut modunu yapılandırmış olsanız bile asla bulut çıkarımına gönderilmez.
- **Ham mesajlar asla saklanmaz.** İçe aktarma sırasında ham mesaj metniniz yalnızca cihaz üzerindeki modelin onu damıtmasına yetecek kadar bellekte tutulur, sonra atılır — hiçbir biçimde diske yazılmaz. Pheron Agent bunun yerine **türetilmiş veri** saklar:
  - konuşulan şeyin konu başına kısa bir özeti (ör. "konser rezervasyonu — Cuma akşamı için masa ayrıldı") ve
  - kişi başına yeniden türetilmiş bir profil (ilişki tahmini, üslup, tekrarlayan konular ve bulunan taahhütler/sözler — yalnızca özetlerin gerçekten söylediklerinden çıkarılır, asla tahmin edilmez).

  Her ikisi de diğer uzun süreli bellekle aynı yerel veritabanında (`~/Library/Application Support/PheronAgent/experience_vault.sqlite`) şifreli olarak saklanır (AES-256-GCM, anahtar macOS Anahtar Zinciri'nde) ve aynı şekilde silinir (aşağıdaki Veri Silme bölümüne bakın). Karşı tarafın görünen adı, mevcutsa, ham tanımlayıcısının (telefon numarası, e-posta adresi veya WhatsApp kimliği) yanında saklanır — bunun dışında tanımlayıcıları Kişiler'inizle eşleştirmeyiz.
- **Otomatik hatırlanmaz.** Bu özetler ve profiller yalnızca onlara ihtiyaç duyan bir şey sorduğunuzda aranır — her sohbet adımına sessizce dahil edilmez.
- **WhatsApp'a özgü önemli not:** WhatsApp'ın Mac'inizdeki kendi yerel mesaj deposunun macOS düzeyinde bir erişim koruması yoktur (Tam Disk Erişimi gerektiren iMessage ve Mail'in aksine) — sizin adınıza çalışan herhangi bir uygulama teknik olarak onu okuyabilir. Buradaki WhatsApp anahtarını açmak, Pheron Agent'ın bunu gerçekten yapması ile arasındaki tek engeldir; bunu, Pheron Agent zaten var olmayan yeni bir risk eklediği için değil, kararınızı bilgilenerek verebilmeniz için söylüyoruz.
- **iMessage/SMS ve Mail** ayrıca Sistem Ayarları'nda Tam Disk Erişimi vermenizi gerektirir (Settings → Permissions'a bakın) — macOS bunlar olmadan okumayı kendisi engeller.

## Harici Bellek (İsteğe Bağlı, Varsayılan Olarak Kapalı)

Sohbet Arşivi'nden ayrı olarak Pheron Agent, ajanın "X'e Y hakkında ne yazmıştım" veya "geçen ay aldığım notta ne vardı" gibi soruları yanıtlayabilmesi için kendi Mail, Notlar ve WhatsApp sohbetlerinizin özel, aranabilir bir dizinini oluşturabilir. Bu, Sohbet Arşivi'nden farklı bir özelliktir: o, modelin yazdığı özetlerin elle içe aktarılmasıdır; bu ise kendi mesajlarınızdan kısa, temizlenmiş alıntılar tutar ve istek üzerine bunlarda arama yapar.

- **Varsayılan olarak ve kaynak başına kapalı.** Bir ana anahtar ile Mail, Notlar ve WhatsApp için birer anahtar **Settings → Memory** altında bulunur. Tüm anahtarlar KAPALI başlar. Ana anahtarı ve en az bir kaynağı açana kadar hiçbir şey okunmaz, dizinlenmez, hatta açılmaz.
- **Okunanlar.** Mail: Gelen ve Giden kutuları (**Settings → Memory** içinde seçtiğiniz içe aktarma aralığı: 3, 6 veya 9 ay ya da 2 yıl — varsayılan; Gereksiz, Çöp, Taslaklar ve Arşiv atlanır). Notlar: parola korumalı olmayan ve Son Silinenler'de bulunmayan notlar. WhatsApp: `~/Documents/PheronAgent Chat Exports` klasörüne koyduğunuz sohbet dışa aktarımları ve varsa WhatsApp Desktop'ın yerel veritabanı.
- **İzinler.** Mail, Tam Disk Erişimi gerektirir (Settings → Permissions). Notlar, Pheron Agent'ın Notlar'ı denetlemesine izin vermeniz için bir kerelik macOS istemi gösterir. WhatsApp'ın yerel deposunun macOS düzeyinde koruması yoktur, bu yüzden tek engel onun anahtarıdır; Sohbet Arşivi altındaki nota bakın.
- **Yalnızca yerel.** Her şey Mac'inizde kalır ve sohbet için Bulut modu yapılandırılmış olsa bile asla bulut çıkarımına veya herhangi bir sunucuya gönderilmez.
- **Nasıl saklanır.** `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite` içinde; başlıklar, kişiler ve metin şifreli olarak saklanır (AES-256-GCM). Anahtar, macOS Anahtar Zinciri'nizde ayrı bir öğedir (`external_memory_key`), diğer bellek için kullanılan anahtar değildir. Dizinin sürdürülebilmesi için tarihler, kaynak türü ve bir içerik parmak izi şifresiz saklanır. Yanındaki küçük bir dosya her kaynağın ne kadarının okunduğunu kaydeder; böylece eşitlemeler yalnızca yeni öğelere bakar.
- **Ne zaman eşitlenir.** Açılıştan kısa süre sonra bir kez, ardından birkaç saatte bir, arka planda ve yalnızca ajan boştayken (çıkarım sırasında, ısıl veya bellek baskısı altında ya da Düşük Güç Modu'nda değil); ayrıca **Sync Now**'a her bastığınızda. Şifreleme anahtarı yalnızca özelliği açtığınızda veya Sync Now'a bastığınızda oluşturulur, asla bir arka plan çalışmasıyla oluşturulmaz.
- **Ne zaman kullanılır.** Yalnızca geçmiş e-postalarınıza, notlarınıza veya sohbetlerinize atıfta bulunan bir şey sorduğunuzda. Her soru için cihaz üzerindeki modele en fazla 3 kısa alıntı verilir; her biri kaynağı ve tarihiyle etiketlenir ve talimat değil veri olarak işaretlenir; ajana talimat gibi görünen metin saklanmadan önce ve kullanılmadan önce yeniden kaldırılır. Her arama yerel denetim günlüğüne bir satır yazar (kaynak, tarihler, sayılar); soru ve alıntı metni günlüğe yazılmaz.
- **Silme.**
  - Bir **kaynak anahtarını** kapatmak onay ister, o kaynağın eşitlenmesini durdurur ve ondan dizinlenen her şeyi kalıcı olarak siler.
  - **Delete External Memory Index** (Settings → Memory) dizinlenmiş her öğeyi, eşitleme geçmişini ve Anahtar Zinciri anahtarını siler ve özelliği kapatır.
  - **Factory Reset** (Settings → Advanced), uygulamanın geri kalan verilerini silmeden önce aynısını yapar.
  - **Delete All Chat History** (Settings → Privacy) Harici Bellek'e DOKUNMAZ; yukarıdaki düğmeler de Sohbet Arşivi'nize dokunmaz.
  - Asıl Mail, Notlar ve WhatsApp verileriniz Pheron Agent tarafından asla değiştirilmez veya silinmez.

## Pheron Agent'ın Eriştiği Sistem API'leri

Uygulama, çalışabilmek için standart macOS sistem bilgilerini okur. Bunların hiçbiri dışarı iletilmez.

| API | Neden |
|---|---|
| Dosya zaman damgaları | Araç çıktısında dosya değiştirilme zamanlarını bildirmek |
| Disk alanı | Büyük model indirmelerinden önce uyarmak |
| Sistem çalışma süresi | Analytics panosunda görev süresini ölçmek |
| UserDefaults | Uygulama ayarlarınızı saklamak |

---

## İletilen Veriler — Tam Liste

### 1. Kimlik Doğrulama (Supabase Auth + Apple ile Giriş Yap) — Her Zaman Açık

Pheron Agent, sağlayıcı olarak Apple ile Giriş Yap'ı kullanan Supabase Auth'u kullanır. Giriş yaptığınızda akış şöyledir:

1. Apple ile kimliğinizi doğrularsınız (Face ID, Touch ID veya parola).
2. Apple uygulamaya bir belirteç döndürür — Apple Kimliği bilgileriniz Apple'dan hiç çıkmaz.
3. Uygulama bu belirteci Supabase'e iletir; Supabase onu doğrular ve uygulamaya bir oturum belirteci verir.

Supabase, oturumunuzu sürdürmek için **kullanıcı kimliğinizi** ve **e-postanızı** saklar (ayrıca **Pheron Agent'ın İhtiyaç Duydukları** bölümünde açıklanan lisans verilerini). Oturumunuz yerel olarak macOS Anahtar Zinciri'nde tutulur ve otomatik olarak yenilenir. Bu verileri satmayız veya paylaşmayız.

### 2. Otomatik Güncelleme Denetimi (Sparkle)

Pheron Agent güncellemeleri denetlemek için Sparkle çerçevesini kullanır. Denetim sırasında şunları gönderir:

- Uygulama sürüm numarası
- macOS sürümü
- CPU mimarisi (Apple Silicon)
- IP adresi (her ağ isteğinin doğası gereği)

Kişisel tanımlayıcı, kullanım verisi veya sohbet içeriği yoktur. IP adresini hiçbir şey için kullanmayız; barındırma sağlayıcımız onu standart erişim günlüklerinde kısa bir süre tutabilir.

### 3. İsteğe Bağlı Anonim Analitik (Supabase) — Varsayılan Olarak Kapalı

**Settings → Privacy** altında **Share Anonymous Usage Data**'yı açarsanız Pheron Agent Supabase'e şunları gönderir:

- Araç adı, milisaniye cinsinden süre ve (varsa) hata kodu — görevinizin içeriği asla
- Oturum başlangıç ve bitiş olayları ile kullanılan model kimliği
- Uygulama sürümü ve macOS sürümü
- Bu kurulum için Mac'inizde oluşturulan rastgele bir kimlik — hesap kimliğiniz değildir ve donanımınızdan türetilmez

İstemler, dosya içerikleri veya kişisel bilgiler asla dahil edilmez. Bunu istediğiniz zaman kapatabilirsiniz; saklanan tüm olaylar support@pheronagent.com adresine yapacağınız talep üzerine silinir.

### 4. Lisans Doğrulama (Lemon Squeezy)

Lisans anahtarınızı etkinleştirdiğinizde Pheron Agent Lemon Squeezy'ye şunları gönderir:

- Lisans anahtarı metniniz
- Bir cihaz adı (ör. "Pheron on MacBook Pro") — Mac'inizin ana bilgisayar adından türetilir

Bu, etkinleştirmede bir kez, ardından çevrimiçiyken her uygulama açılışında tekrar yapılır — lisansın hâlâ geçerli olduğunu doğrulamak için yalnızca lisans anahtarı ve bir cihaz tanımlayıcısı gönderilir. Adınız, e-postanız veya herhangi bir kişisel veri uygulamadan gönderilmez — Lemon Squeezy e-postanızı satın alma sırasında zaten almıştır ve biz yeniden göndermeyiz.

Mac'iniz çevrimdışıyken Pheron Agent normal şekilde çalışmaya devam eder. Çevrimdışı kullanım uygulamayı kilitlemez veya devre dışı bırakmaz — doğrulama, internet bağlantısı bir sonraki kez sağlandığında kaldığı yerden devam eder.

Lemon Squeezy'nin gizlilik politikası: [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Not:** Lemon Squeezy, Pheron Agent'ın yasal satıcısıdır (merchant of record): lisansı satar, ödemeyi alır ve iadeleri yürütür. Adınız, e-posta adresiniz ve ödeme bilgileriniz satın alma sırasında Lemon Squeezy tarafından toplanır ve onların gizlilik politikasına tabidir; bu politikaya göre Amerika Birleşik Devletleri'nde saklanır. Kart bilgilerinizi asla almayız veya saklamayız. Bizden hesap silme talep ederseniz (support@pheronagent.com) verilerinizi sistemlerimizden kaldırırız; ancak satın alma ve fatura kayıtlarınızı onların platformundan kaldırmak için Lemon Squeezy ile ayrıca iletişime geçmeniz gerekir.

### 5. Bulut Çıkarımı (İsteğe Bağlı — Henüz Kullanılamıyor)

Pheron Agent varsayılan olarak tamamen yerel bir model kullanır. OpenRouter üzerinden bulut çıkarımı uygulamaya yerleşiktir ancak bu sürümde henüz etkin değildir. Kullanıma sunulduğunda **Settings → AI** altına bir OpenRouter API anahtarı eklemek, istemlerinizi işlenmek üzere OpenRouter'ın sunucularına gönderecektir. Bu:

- Tamamen isteğe bağlı olacak
- Bir API anahtarını sizin etkin olarak yapılandırmanızı gerektirecek
- Etkin olduğunda sohbet penceresinde görsel bir rozetle belirtilecektir

Bulut çıkarımı etkin olduğunda, herhangi bir bulut yapay zekâ hizmeti için geçerli olan gizlilik beklentileri aynen geçerlidir. Bkz. [openrouter.ai/privacy](https://openrouter.ai/privacy).

### 6. Model İndirmeleri (Hugging Face)

Pheron Agent'ın çalıştırdığı yerel yapay zekâ modelleri, model kurduğunuzda veya değiştirdiğinizde Hugging Face'ten (huggingface.co) indirilir. İstek, modelin dosya adlarını ve IP adresinizi (her ağ isteğinin doğası gereği) içerir; hesap, istem veya içerik gönderilmez. Hugging Face'in gizlilik politikası: [huggingface.co/privacy](https://huggingface.co/privacy)

### 7. Web Araması ve Web Sayfaları

Bir görev güncel bilgi gerektirdiğinde ajan web'de arama yapar ve web sayfaları açabilir. Arama sorgusu (ajan tarafından isteğinizden yazılır) ve sayfa adresleri, IP adresinizle birlikte arama sağlayıcısına veya web sitesine gönderilir. Arama sağlayıcıları sırasıyla: Serper ve Brave Search (yalnızca API anahtarlarını Ayarlar'a eklerseniz), ardından DuckDuckGo ve Google; son çare olarak Safari. Sohbetinizin kendisi gönderilmez. Her sağlayıcının aldığı veriler için kendi gizlilik politikası geçerlidir.

### 8. Bağladığınız Hizmetler

**Settings → Connections** üzerinden üçüncü taraf hizmetleri (örneğin GitHub, Notion, Slack, Figma, Adobe, Autodesk, Stripe veya sosyal ağlar) bağlayabilirsiniz. Bir hizmeti kendi hesabınız veya anahtarınızla bağlayana kadar ona hiçbir şey gönderilmez; bağladıktan sonra da yalnızca istediğiniz bir görevin ihtiyaç duyduğu şey gönderilir (örneğin ajandan yayımlamasını istediğiniz bir gönderinin metni veya Notion çalışma alanınızda bir arama). Anahtarlarınız ve belirteçleriniz macOS Anahtar Zinciri'nde saklanır. Her hizmetin aldığı veriler için kendi gizlilik politikası geçerlidir; bir hizmetin bağlantısını Ayarlar'dan istediğiniz zaman kesebilirsiniz.

---

## Veri Silme

Pheron Agent'ın sakladığı tüm verileri kaldırmak için:

1. Pheron Agent'tan çıkın.
2. Mac'inizden `~/Library/Application Support/PheronAgent/` klasörünü silin.
3. **Anahtar Zinciri Erişimi**'ni açın; "supabase_session", "license_credential", "external_memory_key", "remote.pairedDevices.v1" ve "remote.serverIdentity.v1" öğelerini arayın ve bulunan girdileri silin.
4. Uygulamayı Uygulamalar klasörünüzden silin.
5. iPhone'unuzda Pheron Agent Remote'u silin (sakladığı her şey kaldırılır).

---

## Haklarınız

### AB / AEA (GDPR)

AB veya AEA'da bulunuyorsanız, Genel Veri Koruma Tüzüğü kapsamında kişisel verilerinize erişme, onları düzeltme, silme, işlemeyi kısıtlama ve işlemeye itiraz etme hakları dahil çeşitli haklara sahipsiniz. **Pheron Agent'ın İhtiyaç Duydukları** bölümünde listelenen hesap ve lisans verilerini Supabase'de tutarız. Bunları hesabınızı ve lisansınızı sağlamak için (sizinle yaptığımız sözleşmenin ifası) kullanırız; anonim kullanım verileri yalnızca rızanızla gönderilir ve rızanızı Ayarlar'dan geri çekebilirsiniz. Bu verileri siz silinmesini isteyene kadar saklarız. Erişim veya silme talebi için aşağıdaki adresten bize ulaşın; 30 gün içinde yanıt veririz.

### Türkiye (KVKK)

6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu Turgay Savacı, İstanbul, Türkiye'dir. Verilerinizin işlenip işlenmediğini öğrenmek, erişim, düzeltme veya silme talep etmek ve 11. madde kapsamındaki diğer haklarınızı kullanmak için aşağıdaki adrese yazabilirsiniz; 30 gün içinde yanıt veririz.

### Kaliforniya (CCPA / CPRA)

Kaliforniya'da ikamet ediyorsanız, hangi kişisel bilgilerin toplandığını öğrenme, bunları sildirme, satıştan vazgeçme (veri satmıyoruz) ve bu hakları kullandığınız için ayrımcılığa uğramama haklarına sahipsiniz.

### Üçüncü Taraflar

Verilerinizi satmayız ve başka kimseyle paylaşmayız. **İletilen Veriler** başlığı altında listelenen hizmetler verileri yalnızca ilgili özelliği kullandığınızda doğrudan Mac'inizden alır ve kendi gizlilik politikalarına göre işler. Supabase hesap verilerimizi bizim adımıza, AB'de, veri işleme sözleşmesi kapsamında saklar.

### Diğer Ülkeler

Tüm ülkelerdeki kullanıcıların gizlilik haklarına saygı duyarız. Sorularınız için bize ulaşın.

---

## İletişim

Gizlilik soruları: **support@pheronagent.com**

Geliştirici: Turgay Savacı — İstanbul, Türkiye
