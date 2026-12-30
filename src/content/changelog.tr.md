# Değişim Günlüğü

Bu projedeki tüm önemli değişiklikler bu dosyada belgelenir.

Format [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) esas alınmıştır ve bu proje [Semantic Versioning](https://semver.org/spec/v2.0.0.html) sürümlemesine uyar.

## [1.1.2] - 2026-12-30

### Eklenenler
- **Etkileşimli Çevrimdışı HTML Panolar (`dashboard_builder`)** — KPI ızgaraları, sıralanabilir tablolar ve satır içi SVG grafiklerle kendi kendine yeten, sohbet içi canlı önizleme kartlı çevrimdışı HTML panolar oluşturun.
- **Sesli Dikte ve Çok Dilli Sesli Koç** — Sohbet giriş çubuğundan cihaz içi konuşma tanıma ile doğrudan dikte verin; **5 dil** (`TR`, `EN`, `DE`, `FR`, `ES`) arasında tek tıkla geçiş yapın ve TTS hız önayarlarını (`0.8×`, `1.0×`, `1.15×`) kullanın.
- **Tıklanabilir Dosya Bağlantıları ve İşlem Kartları** — Pheron Agent'ın oluşturduğu veya dışa aktardığı her dosyanın sonunda deterministik tıklanabilir bağlantı ve **Aç / Finder'da Göster** kartı yer alır.
- **Arayüzsüz Video Düzenleme ve Yerel Deşifre** — `video_processor` (FFmpeg / VideoToolbox / Apple Vision akıllı kadraj, kırpma, birleştirme, ses normalizasyonu ve `yt-dlp`) ile `media_transcribe` (yerel Whisper / Apple Speech kelime zaman damgalı `.srt`, `.vtt`, `.ass` altyazı dökümü) eklendi.
- **32 Yerleşik Mesleki Uzmanlık Paketi ve Zenginleştirilmiş Sistem Tasarımı** — 26 paketten **32 uzmanlık paketine** genişletildi: **Grafik Tasarım ve Sanat Yönetimi**, **Three.js ve WebGL 3D**, **2D Motion, Whiteboard ve Manim**, **Yabancı Dil Eğitmeni** (CEFR A1–C2 roleplay, kelime defteri, HTML5 flashcard), **Oyun Geliştirme Mühendisliği** (Godot 4, Unity 6, Unreal 5.9, HTML5/Phaser, FSM/AI, shader'lar) ve **Spor ve Fitness Antrenörü** (ev ve salon programlaması, RPE/RIR otoregülasyonu, ekipman ikamesi, sakatlık güvenliği, HTML5 antrenman kartı) eklendi; **Yazılım Mimarisi** paketi System Design yapı taşlarıyla zenginleştirildi.
- **96 Yerel Araç: Unity 6 MCP, ArchiCAD BIM ve Varsayılan Uygulama Yönetimi** — **Unity 6+ MCP** (`unity_engine_tool`), **Graphisoft ArchiCAD** yerel JSON API (`archicad_bim_tool`), **Unreal Engine 5.9** desteği ve uzantıya göre macOS varsayılan uygulama sorgulama/değiştirme (`app_launcher`) eklendi.
- **Blender 5.2 Yüksek Seviyeli Yapı Taşları ve Cycles Stüdyo Render** — `mug`/`vase` primitifleri, `bevel`/`hollow`, deterministik `on_top_of` yerleştirme, prosedürel PBR materyaller, gerçek FOV destekli `auto_frame` ve `CYCLES` Metal GPU + stüdyo ışık güvencesi eklendi.

### Düzeltilenler
- **Kenar Çubuğu Geçişi, Mikrofon Çökmesi ve Kararlılık** — Kenar çubuğunda sohbet değiştirme hatası, mikrofon dikte çökmesi, uzun çıktı tekrar döngüleri ve başarısız adım etiketleri düzeltildi.
- **Araç Yönlendirme, Belge Bütünlüğü ve Arayüz İyileştirmeleri** — Yabancı Dil Eğitmeni hedef dil kilidi, `write_file` çift kaçışlı satır sonu düzeltmesi, erken adım tamamlandı etiketi, Menü Çubuğu ve Analitikte gerçek aktif/toplam araç sayacı, tam yanıt metin seçme/kopyalama, doğal dilde anlık yerel matematik hesaplama ve Ayarlar → AI yerleşim düzeni düzeltildi.

## [1.1.1] - 2026-12-15

### Eklenenler
- **iPhone için Pheron Agent Remote (iOS 26)** — Yerel Wi-Fi ağında Bonjour keşfi, TLS 1.3 + Secure Enclave QR eşleştirme, canlı sohbet/onay yansıtma, görev ilerleme güncellemeleri, Yerel Anlık Bildirimler ve tam Türkçe + İngilizce desteği.
- **26 Hazır Mesleki Uzmanlık Paketi ve 7 Rol Profili** — 9 disiplinde yalnızca ilgili isteklerde yüklenen uzmanlık paketleri (sıradan sohbetlerde 0 ek token), canlı arama, kategori filtresi, önizleme ve Onboarding rol seçicisi.
- **`agentskills.io` / `.skillsbundle` İçe-Dışa Aktarma ve Aday Beceriler** — **Settings → AI → Skills Options…** altında güvenlik, symlink, boyut ve betik önizlemeli beceri içe aktarma. Tüm yeni ve içe aktarılan beceriler onaylanana kadar aday olarak bekler; betikler asla otomatik çalıştırılmaz ve `allowed-tools` yoksayılır. **Origin & Impact** kanıt önizlemesi, **Broad scope** uyarısı, tek tıkla **Undo** ve **Disable / Enable / Delete / Export…** kontrolleri dahil.
- **Xcode 27.3 Entegrasyonları** — `xcode_mcp_tool` içinde yerel String Catalog (`.xcstrings`) MCP iş akışı, resmi `xcrun lldb-mcp` hata ayıklayıcı desteği (`lldb_mcp_tool` — backtrace, çökme analizi ve Swift Concurrency görev ağaçları), tek tıkla **Import from Xcode…** (`xcrun agent skills export`) ve cihaz içi CoreSpotlight / App Intents 27.3 konuşma indeksleme.
- **Harici Bellek için Akıllı Kayıt Doğrulama (Record Verification)** — Yerel model, rapor altındaki hatırlatma şeridinde gösterilmeden önce Mail, Notlar ve WhatsApp kayıtlarını doğrular. Doğrulanmış modeller (ör. Qwen3.5 9B) hemen çalışır; diğer yerel modeller boştayken otomatik 20 vakalık yerel ölçüm yapar (veya **Verify Now** ile hemen).
- **Polar.sh MCP (`polar_tool`) ve 108 Araç** — Bağlantı Merkezi'nde Production & Sandbox OAuth destekli resmi Polar.sh uzak MCP sunucusu (toplam 32 servis, 108 yerel araç).
- **Hibrit Konum Yönlendirmesi (`get_current_location`)** — Nöbetçi eczane, sinema, trafik ve etkinlik gibi yerel sorular için yalnızca şehir/ilçe bilgisi (ham koordinat asla paylaşılmaz).
- **Uygulama İçi Yardım Rehberleri ve Türkçe Hukuki Metinler** — Kapsamlı Türkçe + İngilizce Kullanım ve Ayarlar Kılavuzları ile uygulama dilini takip eden Türkçe Gizlilik Politikası, EULA ve İade Politikası.

### Geliştirilenler
- **11 Sekmeli Sadeleştirilmiş Ayarlar ve Apple HIG İyileştirmeleri** — **Automations** ve **Timeline** bölümleri **Settings → Advanced** altına toplandı; beceri yönetimi **Settings → AI → Skills Options…** penceresinde birleştirildi; Gizlilik geçmiş/silme kontrolleri sağ alta alındı ve Cost detaylı rapor penceresi diğer sekmelerle aynı boyutlandırmaya kavuştu.
- **%100 Cihaz İçi Çıkarım** — Üçüncü taraf bulut LLM yönlendirmesi (OpenRouter) tamamen kaldırıldı; tüm sohbetler yalnızca Apple Silicon Mac'inizde çalışır.
- **Daha Güvenli Arka Plan Öğrenmesi** — Eksik API anahtarları, çevrimdışı yerel uygulamalar ve reddedilen onay/izinler asla kural olarak öğrenilmez; öğrenilen kurallar yalnızca kaynak araç çiftine bağlı kalır.

### Düzeltilenler
- **Kendi Penceresinde Erişilebilirlik Çökmesi (`SIGSEGV`)** — Pheron Agent ön plandayken erişilebilirlik ağacı okunduğunda artık ana thread'de ve sınırlı tarama bütçesiyle çalışıyor; dış uygulamalar arka planda kalıyor.
- **Tarayıcı Canlı İnceleme Tekrar Engeli** — `browser_snapshot`, ekran görüntüleri, konsol/ağ denetimleri ve UI ağacı okumaları tıklama/sayfa güncellemesi sonrası mükerrer çağrı olarak engellenmiyor.
- **İlk Açılışta Menü Çubuğu Yanıtı** — Menü çubuğu öğeleri uygulama ilk açıldığında başka uygulamaya geçmeye gerek kalmadan hemen aktif oluyor.
- **Yönlendirme, Parser ve Adım Durumu Düzeltmeleri** — Emir kipli komutlar ve uzmanlık paketi görevleri sohbet moduna düşmüyor; 3B olmayan tasarım/video istekleri Blender'a gitmiyor; HTML/JSX/Swift açılı parantezleri ve tam cevaplar korunuyor; uzmanlık taslakları gereksiz web araştırması gecikmesini atlıyor ve başarısız adımlar kırmızı `!` yanında olumsuz ifadeyle gösteriliyor.
- **Kenar Çubuğu Zaman Damgaları ve WebFetch Temizliği** — Canlı göreli zaman damgaları düzeltildi ve arka plan WebFetch pencerelerinin masaüstünde açık kalması önlendi.
- **Notlar, Görseller, Web Başlıkları ve Uzmanlık Paketleri** — Notları listelemek artık AppleScript hatasıyla başarısız olmuyor; görsellerdeki metin, sayı ve kodlar cihaz içi metin tanımayla birebir okunuyor; başlık soruları açık sayfadan yanıtlanıyor; Uzmanlık Paketi görevleri doğru uzmana gidiyor, başlık ya da soru yerine yer tutuculu tek ve eksiksiz bir doküman teslim ediyor ve doküman kaydedilir kaydedilmez tamamlanıyor.

## [1.1.0] - 2026-12-08

### Eklenenler
- **Rapor Ajanı** — Raporlar artık sabit bir araştırma sürecini izliyor: birden fazla arama motoru, gerçekten okunan sayfalar, bir kanıt defteri ve her cümlenin alıntılanan bir kaynaktan yazılıp teslimden önce o kaynağa karşı doğrulanması. Resmî kaynaklar Wikidata ile doğrulanır, araştırma planını önce onaylayabilirsiniz (Ayarlar > General > Reports) ve durdurulan bir rapor o ana kadar yazılmış bölümleri yine teslim eder.
- **Aylık Görev ve Maliyet Analizi** — Ayarlar > Maliyet, aylık bir özet ve üç sekmeli bir rapor (Kategoriye Göre Görevler, Verimlilik ve Ölçüm, Kanallar, Modeller ve Günler) gösterir; ölçülen enerji kullanımı kendi tarifenizle fiyatlanır ve Markdown olarak dışa aktarılabilir. Ajan, "bu ay ne kadar tuttu?" sorusunu yeni `monthly_cost_report` aracıyla yanıtlar.
- **Ana Modelde Görüntü Desteği** — Görüntü katmanı içeren modeller (Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3, Devstral Small) görsel desteğiyle yüklenir ve görsel sorularını bellekte ikinci bir model olmadan kendileri yanıtlar — 16 GB Mac'lerde Qwen3.5 9B dahil.
- **LLM Altyapısı ve Kataloğu** — MLX, mlx-swift 0.33.0 / mlx-swift-lm 3.33.0 sürümüne güncellendi; modeller yayımlandıkları haliyle ve yayıncının kendi örnekleme ayarlarıyla yüklenir, bir modelin çalışıp çalışamayacağına hiçbir şey indirilmeden önce motorun kendisi karar verir. Yeni: Qwen3.8 27B, NVIDIA Nemotron 3.5 Lightning 30B-A3B, LFM2.5 24B-A2B, Qwen3.5 4B 3D-Coder ve MiniCPM5 2B.
- **Kendini Geliştiren Hafıza** — Arka plan öğrenmesi 45 saniyelik boşta kalma süresini bekler, öğrenilen beceriler kaydedilmeden önce doğrulanır, her beceri güncellemesi önceki sürümü saklar ve başarısız olan beceriler otomatik olarak onarılır veya devreden çıkarılır.
- **Arayüzsüz Ses Düzenleme (`audio_processor`)** — Hiçbir ses düzenleyici açmadan FFmpeg tabanlı gürültü azaltma, normalleştirme, kırpma, fade, EQ, kompresör, tempo, perde ve sessizlik kırpma; ayrıca tam, yıkıcı olmayan bir ID3v2.3/2.4 etiket motoru.
- **Adobe ve CAD Entegrasyonları** — Adobe Creativity (Cloud OAuth), Adobe Desktop Suite, Autodesk APS ve SVG dışa aktarımlı yerel bir AutoCAD / DXF motoru.
- **Bağlantı Merkezi ve Dual-Era MCP** — 31 servisin tamamında Bağlantıyı Test Et, anahtar ya da uygulama gereken her serviste o sayfaya giden düğme ve tek tıkla Redirect URI kopyalama; MCP bağlantıları önce 2026-07-28 protokolünü dener, desteklenmiyorsa otomatik olarak eskisine döner. Toplam 105 araç.
- **Anonim Tanılama Dışa Aktarımı** (Ayarlar > Gizlilik) — Sohbet geçmişi, dosya yolları, e-posta ya da token içermeyen, gizlilik için temizlenmiş bir destek paketi.
- **Canlı Etkinlik Görünümü ve Pencere Menüsü** — Çalışan bir görev; her adımı, canlı düşünme önizlemesini ve gerçek önbellek/hız değerlerini gösteren katlanabilir bir kartla izlenir; uygulamaya standart bir Pencere menüsü (Küçült, Yakınlaştır, Sohbet ⌘0, Tümünü Öne Getir) ve Kapat ⌘W eklendi.
- **Bir Kez Onayla, Her Zaman Onayla veya İptal** — Yüksek riskli işlemlerde onay kartının altında düğmeler çıkar (uygulamada "Approve Once", "Always Approve", "Cancel"). "Always Approve" o tür işlem için onayı saklar; Ayarlar > Security kaç onay saklandığını gösterir, Manage… listeyi açar ve istediğinizi silebilirsiniz.
- **Konum Yanıtları** — "Neredeyim?" sorusu, Konum izni verildiyse (Ayarlar > Permissions) bu Mac'in konum servislerinden ve sorunun dilinde yanıtlanır.
- **Dosya Yedekleri** — Ajan bir dosyanın üzerine yazmadan önce uygulamanın kendi klasöründe bir kopyasını saklar; Ayarlar > General > File Backups ne kadar yer kullanabileceklerini belirler.
- **OrbStack (`orbstack_control`)** — Konteynerler, Docker Compose projeleri ve Linux makineleri. Konteyner ya da komut çalıştırmak, bir Linux makinesine dosya erişimi vermek ve silmek önce onay ister.
- **96–512 GB Mac'ler için Büyük MoE Modelleri** — Qwen3.5 397B-A17B ve 122B-A10B (metin + görüntü), Qwen3-Coder 480B-A35B, Qwen3 235B-A22B 2507 Instruct/Thinking, Qwen3-Next 80B-A3B Instruct/Thinking, Qwen3-Coder-Next, GLM-4.7, GLM-4.5-Air ve Nemotron 3 Super; 6-bit ve 8-bit sürümleriyle. Yalnızca Model Hub'da seçtiğinizde kurulur; ilk kurulum en fazla 20 GB indirir.
- **Web Arama Anahtarları** — Serper ve Brave'in MCP Hub'da kendi kartları var: Get API Key düğmesi ve canlı anahtar testi.
- **Lisans** — Bir lisans tek bir Mac'te çalışır (Ayarlar > Profile > Deactivate on This Mac… ile taşınır), her görev lisansı kontrol eder ve uygulama 7 güne kadar çevrimdışı çalışır.

### Düzeltilenler
- **Sohbet Penceresi Kararlılığı** — Konuşmalar birbirinden ayrı tutulur (çalışan bir görev artık başka bir sohbete sızmaz), yanıtlar bir kez ve sırasıyla görünür, tamamlanmış bir görev artık "planning loop" hatasıyla bitmez.
- **Kopyala ve Yapıştır** — ⌘C, ⌘V, ⌘X, ⌘A ve ⌘Z her pencerede yeniden çalışıyor; Düzen menüsü geri geldi.
- **Audacity** — Betik desteği olmayan Audacity 4 artık açılmaz; Audacity 3.7.x veya `audio_processor`'a yönlendirilirsiniz ve çalışmamış bir komut artık "tamamlandı" olarak bildirilmez.
- **Gönderim Onayı** — Apple Mail ve Lark mesajları artık diğer tüm mesaj araçları gibi göndermeden önce onay ister.
- **Onay Kartları** — Okunabilir ayrıntılar, tek gösterim, gerçek servis (WhatsApp veya iMessage) ve alıcı adıyla; bağlı olmayan bir servis için kart çıkmaz, onaylanıp başarısız olan bir işlem tekrar sorulmaz veya "tamamlandı" olarak bildirilmez.
- **Hafızaya Kaydetme** — "…hatırla" ile biten Türkçe istekler artık gerçekten kaydediliyor ve asistanın kendi davranışı artık sizin tercihiniz olarak kaydedilmiyor.
- **Bağlantı Süreleri** — Instagram bağlantısı artık 60 gün sonra sona ermiyor, Slack token'ları doğru yenileniyor ve Stripe, Stripe'ın barındırdığı sunucuya bağlanıyor.
- **Görev Ortasında MCP Sunucuları** — Tarayıcı ve diğer MCP sunucuları artık başladıktan 15–30 saniye sonra, görevin ortasında kapatılmıyor.
- **Motor Başlangıcı ve Görüntü** — Açılıştan sonraki ilk istek "Engine not primed" hatasıyla başarısız olmak yerine modelin yüklenmesini bekler; Qwen3.5 görüntü modelleri artık ilk yanıttan sonra hata vermiyor.
- **Hız** — Ajanın sabit talimatları görevler arasında önbellekte tutulur: tekrarlanan görevler yaklaşık iki kat hızlı yanıtlanır, çok adımlı bir görevin sonraki adımları saniyeler sürer.
- **Güvenlik Sıkılaştırması** — Ajanın AppleScript, JavaScript, Python veya kabuk komutlarına koyduğu metin tırnak içine alınır, böylece asla kod olarak çalışamaz. GitHub, Notion, Linear, Jira, Zapier, Sentry, Postgres veya Kit'e yazmak, bir klasörü silmek ve çok adımlı bir planda sosyal sitelerde tıklamak onay ister; X ve LinkedIn kimlikleri denetlenir, bir gönderiye artık yerel dosya ya da yerel ağ adresi eklenemez ve MCP sunucuları sabit sürümlerle çalışır.
- **Yerel API** — İstekler, uygulamanın açılışta yazdığı anahtarı gerektirir (`pheron` komut satırı bunu okur) ve yerel API üzerinden gönderilen bir onay kabul edilmez.
- **Gizlilik** — Oturum açma kayıtları artık anahtar veya e-posta adresi içermez; telemetri rastgele bir kurulum kimliği kullanır.
- **Güvenilirlik** — Bekleyen bir klasör izni penceresi artık uygulamayı dondurmaz, otomasyonlar artık çalışma kaybetmez ve Audacity eksik bir giriş dosyasını reddeder, dışa aktarımın gerçekten oluştuğunu kontrol eder.
- **Raporlar ve Dosyalar** — "rapor.md" gibi bir dosya yazma isteği artık web araştırma raporu başlatmaz ve "Masaüstüne" istenen bir rapor oraya kaydedilir.

## [1.0.7] - 2026-09-19

### Eklenenler
- **Xcode/Simulator Entegrasyonu** — Apple'ın kendi resmi, Xcode içine gömülü MCP sunucusunu köprüler: bir Xcode veya Swift Package projesini derleyin/test edin/okuyun/yazın, ve gerçek bir Simulator'ı (dokunma/yazma/kaydırma, donanım tuşları) uçtan uca yönetin — üçüncü taraf bağımlılık yok.
- **TikTok Entegrasyonu** — Kendi-uygulamanı-bağla yöntemiyle bağlantı (Ayarlar > Bağlantılar > TikTok): bir video veya fotoğraf karuseli doğrudan yayınlayın, veya gözden geçirmek üzere kendi TikTok gelen kutunuza taslak olarak gönderin. Ayrıca kendi profil/içerik üretici bilgilerinizi, video listenizi ve gönderi işleme durumunu okur.
- **X (Twitter) — Yer İmleri, Takip, Sessize Alma, Engelleme, Listeler ve Direkt Mesajlar** — Paylaşma/silme/beğenme/retweet'in ötesinde artık yer imine ekleme, takip etme/bırakma, sessize alma/engelleme, yanıt gizleme, alıntı gönderi, anket, kendi Listelerinizi yönetme ve Direkt Mesaj gönderme/okuma da destekleniyor.
- **LinkedIn — Yeniden Paylaşım, Makale, Çoklu Görsel, Anket ve Belge** — Başka birinin gönderisini yeniden paylaşın, başlık/açıklamalı bir bağlantı paylaşın, tek seferde 20 görsele kadar gönderi atın, anket oluşturun, belge (PDF/PPT/DOC) ekleyin, harekete geçirici mesaj butonu ekleyin ve yayınlanmış bir gönderinin metnini düzenleyin.
- **Facebook — Sayfa Yönetimi ve Fotoğraf Albümleri** — Sayfanızın profil bilgilerini güncelleyin, fotoğraf albümü oluşturup yükleyin, ayrıca gönderi bazlı istatistikler ve tam tepki dağılımı.
- **Instagram — Yorum Moderasyonu** — Kendi gönderinizdeki bir yorumu silmeden gizleyin/gösterin, ayrıca kendi profilinizi ve son medyanızı okuma.
- **Konuşma Arşivi** (Ayarlar > Veri ve Gizlilik) — "X ile ne konuşmuştuk" gibi soruları yanıtlamak için geçmiş iMessage/SMS, WhatsApp ve Mail konuşmalarınızda cihaz üzerinde, opt-in arama. Hiçbir şey buluta gönderilmez; ham mesaj metni asla saklanmaz, sadece konu-bazlı özetler ve kişi profilleri (şifrelenmiş olarak) tutulur.
- **Jira, Slack, Notion ve Zapier — artık tamamen canlı test edildi ve çalışıyor**, her biri öncekinden daha basit veya daha güvenilir bir bağlantı akışıyla.
- **Hooks** — Belirli bir araç çağrısı başarılı olduğunda otomatik olarak bir takip görevi çalıştırın (ör. "her dosya kaydından sonra prettier çalıştır"), mevcut zaman/dosya-değişikliği otomasyonlarının yanında.

### Düzeltilenler
- **Hatırlatıcı Bitiş Tarihleri** — Bitiş tarihi/saati ile oluşturulan bir hatırlatıcı hiçbir tarih olmadan sessizce kaydedilebiliyordu; düzeltildi.
- **Instagram ve Facebook Token Süresi Dolması** — İlk giriş adımından gelen kısa ömürlü token gerçek ~60 günlük olanla hiç değiştirilmediği için her iki bağlantı da bağlandıktan yaklaşık bir saat sonra sessizce çalışmayı durdurabiliyordu; düzeltildi — düzeltmeyi almak için bir kez yeniden bağlanın.
- **TikTok OAuth Güvenilirliği** — Connect via OAuth sırasında genel bir "scope"/"malformed request" hatasının üç ayrı nedeni, hepsi düzeltildi (kopyala-yapıştırdan kalan görünmez karakterler, bir token-değişim biçimlendirme uyuşmazlığı ve bir PKCE kodlama uyuşmazlığı).
- **Notion Bağlantısı** — Notion'ı bağlamayı tamamen imkansız kılan üç ayrı sorun (yanlış OAuth sunucusu, otomatik yerine elle kayıt, yanlış istek kodlaması) vardı; düzeltildi — bağlanmak artık tek bir "OAuth ile Bağlan" tıklaması.
- **Sosyal Medya İstatistik Yanlış Yönlendirmesi** — Bir Facebook veya Instagram Sayfasının "performans" istatistiklerini sormak, gerçek istatistik aracı yerine Mac'inizin kendi CPU/RAM telemetrisiyle yanıtlanabiliyordu; düzeltildi.
- **X Araç Ayrımı** — Beş X aracı (gönderi, silme, etkileşim, listeler, direkt mesajlar) tek bir istekte birbirine karışabiliyordu; artık her istek gerçekten eşleşen tek araca çözümleniyor.
- **Konuşma ve Beceri Hatırlama** — "X ile ne konuştuk" veya "kayıtlı becerilerimi listele" istekleri, gerçek verileriniz yerine modelin kendi hayal gücünden yanıtlanabiliyordu; gerçek bir arama üzerinden yönlendirilecek şekilde düzeltildi.
- **Bağlantı Kullanılabilirlik Titremesi** — Bağlı bir entegrasyon, aynı oturumda daha önce çalıştığı doğrulanmış olsa bile, yoğun sistem yükü altında konuşma ortasında kısa süreliğine kullanılabilir araçlardan kaybolabiliyordu; doğrulanmış-çalışıyor bir sonuç artık çok daha uzun süre güveniliyor.
- **Web Arama Güvenilirliği** — Arama artık 5 katmanlı bir yedekleme zinciri (Serper → Brave → DuckDuckGo → Google → Safari) ve herhangi bir katman başarısız olursa gerçekten bir sonrakine düşüyor, tamamen durmuyor; belirsiz tek-kelime bir sorgu (ör. "Swift 6") artık otomatik olarak netleştiriliyor; ve Safari yedekleme katmanı artık kendi açık Safari pencerelerinize hiç dokunmuyor veya onları kapatmıyor.
- **Uzun Ses Analizi Zaman Aşımı** — Büyük bir dosyada çok uzun bir `music_dna` analizi, hâlâ ilerleme yapıp yapmadığını kontrol etmeyen bir güvenlik sınırı yüzünden yarı yolda öldürülebiliyordu; düzeltildi.
- **Jira Güvenilirliği** — Bazı isteklerde sonsuz yeniden deneme döngüsü ve başarıyla tamamlanmış bir durum değişikliğinin size hâlâ "başarısız" olarak bildirilmesi düzeltildi.
- **Sentry Yeniden Deneme Döngüsü** — Sentry henüz bağlı değilken sonsuz yeniden deneme döngüsüne girme düzeltildi — artık bunu bir kez söylüyor.
- **Entegrasyon Yönlendirme Tutarlılığı** — Jira, Sentry, Linear, Slack veya Postgres'ten bahseden istekler, aynı isteğin farklı çalıştırmaları arasında tutarsız sınıflandırılabiliyordu; artık her seferinde tutarlı şekilde yönlendiriliyor.
- **Yanlış Eylem-Adı Tahmini** — Jira, Linear ve Slack her biri ilk denemede mantıklı görünen ama var olmayan bir eylem adı tahmin edebiliyordu; her biri artık yaygın işlemler için gerçek, doğrulanmış eylemi kullanıyor.
- **Uydurma-Alıntı Yanlış Pozitifi** — Doğru şekilde alıntılanan gerçek bir bağlantı, gömülü bir satır-sonu karakterinin karşılaştırmayı bozması yüzünden hâlâ uydurma kaynak olarak reddedilebiliyordu; düzeltildi.
- **Postgres Başlatma Hatası** — Bir Postgres bağlantısının hiç başlamamasına neden olabilen üst-akış paket bağımlılığı uyumsuzluğu düzeltildi.
- **Analitik Varsayılanı** — Anonim kullanım analitiğinin, Ayarlar > Gizlilik'in her zaman söylediğiyle eşleşecek şekilde gerçekten kapalı olarak varsayılan gelmesi düzeltildi.
- **Xcode Arka Plan Servisi** — Uygulama, Xcode otomasyonuna hiç dokunmasanız bile her başlatmada Xcode'un kendi arka plan geliştirici-araçları servisini sessizce başlatabiliyordu (menü çubuğunda kendiliğinden görünen bir çekiç ikonu olarak fark edilir); artık sadece gerçekten istediğiniz anda başlıyor.
- **Kaynak Sızıntısı (Enerji Takibi ve KV-Cache)** — Enerji kullanımı takibi ve yerel modelin KV-cache'i, bir görev hata ile yarı yolda bitince (sadece temiz bir bitişte değil) serbest bırakılmayı/temizlenmeyi başaramayabiliyordu; Swift 6.4'ün yeni async `defer` desteği kullanılarak etkilenen üç noktada da kapatıldı.

## [1.0.6] - 2026-08-01

### Eklenenler
- **Lark Suite Entegrasyonu** — Lark/Feishu'nun resmi MCP sunucusunu mesajlaşma, sohbetler, takvim, Base, dokümanlar ve görevler için kendi-uygulamanı-bağla yöntemiyle köprüler.
- **LemonSqueezy Entegrasyonu** — Siparişleri, müşterileri, abonelikleri, indirimleri ve lisans anahtarlarını yönetmek için doğrudan REST köprüsü.
- **Kit (ConvertKit) Entegrasyonu** — Aboneleri, yayınları, dizileri ve etiketleri yönetmek için doğrudan REST köprüsü.
- **MCP Hub Bağlantı Kesme Desteği** — Bağlı her servis artık kimlik bilgisini temizlemek ve bağlantıyı kesmek için tek tıkla bir yola sahip.
- **Audacity Entegrasyonu** — Ses düzenleme ve efektler için çalışan bir Audacity örneğini kendi betikleme protokolü üzerinden doğrudan kontrol edin.
- **Apple Notlar, Hatırlatıcılar ve Office Dışa Aktarma** — Yerel Notlar/Hatırlatıcılar desteği, Numbers/Keynote/Pages'ten gerçek Excel/PowerPoint/Word dışa aktarımı ve cihaz üzerinde arka plan kaldırma.

### Düzeltilenler
- **Web Arama ve Alıntı Güvenilirliği** — Düşürülen arama sonuçları, yanlış "eksik yanıt" reddi ve yanlış işaretlenmiş alıntılar dahil bir dizi araştırma-yanıt sorunu düzeltildi.
- **Yeni Araç Keşfedilebilirliği** — Notlar, Hatırlatıcılar, arka plan kaldırma ve Office belge araçları artık basit isteklerle doğru şekilde erişilebilir.
- **Çok Adımlı Görev Tamamlama** — Ajanın bir sonraki adımı yürütmeden tarif edebildiği veya bir raporu yazmadan tamamlandı olarak işaretleyebildiği durumlar düzeltildi.
- **Bellek ve Hatırlama Güvenilirliği** — "Bunu hatırla" istekleri artık sessizce hiçbir şey yapmak yerine güvenilir şekilde kaydediyor.
- **Daha Güvenli Araç Yeniden Deneme Mantığı** — Tekrarlanan hatalardan sonra devre dışı bırakılan bir araç artık otomatik olarak kurtuluyor ve kalıcı kısıtlamalar yeniden denenmek yerine hemen bildiriliyor.
- **Takvim Tarih Doğruluğu** — Etkinliklerin yanlış bir tarihle sessizce kaydedilebildiği bir hata düzeltildi.
- **Stripe ve Git Entegrasyon Düzeltmeleri** — Üst akış değişikliğinden sonra Stripe'ın eylem kümesi düzeltildi ve Git MCP entegrasyonu kararlı hale getirildi.
- **Dosya ve Klasör İşlem Güvenliği** — Yol izni kontrollerinde ve klasör taşıma/kopyalama davranışında uç durumlar düzeltildi.
- **Genel Güvenilirlik** — Telemetri iletimi, tarayıcı otomasyonu, zaman aşımı bütçeleri ve sistem yükü tespitinde küçük düzeltmeler.

## [1.0.5] - 2026-07-24

### Düzeltilenler
- **Kaynak Alıntı Güvenliği** — Alıntı güvenlik kontrollerini aktif yürütme yoluna taşıyarak, ajanın var olmayan kaynak URL'leri, tarihler veya sürüm numaraları alıntılayabilmesi sorunu düzeltildi.
- **Bileşik İstek Yürütme** — Eksik araç çağrılarını zorunlu kılarak, bileşik çok parçalı isteklerin (örn. telemetri ve işletim sistemi sürümünü birlikte istemek) yalnızca yarım yanıtla dönebilmesi sorunu düzeltildi.
- **Kabuk Çıktı Yönlendirme Güvenliği** — Çıplak tek dosya kabuk yönlendirmelerinin (`command > file`) ikili koruma ve yazma güvenlik kontrollerini atlaması engellendi.
- **Bot Tespiti ve CAPTCHA Filtreleme** — Web araması artık arama motorlarından CAPTCHA/bot-doğrulama sayfalarını tespit edip filtreleyerek akıl yürütmenin doğrulama metninden etkilenmesini önlüyor.
- **Google Arama JS Stabilizasyonu** — İstemci taraflı JavaScript render işleminin tamamlanmasını bekleyerek Google arama sonucu getirme işlemi iyileştirildi.
- **Safari Yedek Dayanıklılığı** — Gerektiğinde net izin rehberliğiyle arama yedeği için gerçekten görünür Safari sekmeleri açıyor.
- **Biyometrik ve Anahtarlık Eşzamanlılığı** — Touch ID zaman aşımı işleme düzeltildi ve arka plan Anahtarlık okumalarının araç kullanılabilirlik kontrollerini bloke etmesi engellendi.
- **Daemon Yeniden Deneme Limitleri** — Başarısız arka plan daemon bağlantılarının süresiz olarak yeniden denenmesi engellendi.

### Eklenenler
- **Yetkili Kaynak Araştırması** — Ajan artık üçüncü taraf arama snippet'leri yerine resmi proje verilerine, yapılandırılmış spesifikasyonlara ve doğrudan dokümantasyona öncelik veriyor.
- **Genişletilmiş GitHub Araç Setleri** — GitHub Actions, kod güvenliği, Dependabot, tartışmalar, danışma bildirimleri, gist'ler, projeler, etiketler ve bildirimler için erişim eklendi.

## [1.0.4] - 2026-07-06

### Eklenenler
- **MCP Araç Köprüleri** — Pheron Agent artık Git, Playwright tarayıcı otomasyonu, Perplexity web araması, Stripe, GitHub, Notion, Unreal Engine ve Zapier dahil harici Model Context Protocol (MCP) sunucularıyla entegre oluyor.
- **MCP Hub ve Bağlantılar** — Harici araç bağlantıları için kimlik bilgilerini kolayca yapılandırmak, kaydetmek ve test etmek için Ayarlar > Bağlantılar'da özel bir kart-ızgara sihirbazı eklendi.
- **Bağlam Duyarlı Öneriler** — Ajan artık bir görev, kimlik bilgisi gereken bir araç gerektirdiğinde Ayarlar > Bağlantılar'da eksik entegrasyonları bağlamayı öneriyor.
- **Birleşik Ekran ve Erişilebilirlik Akıl Yürütmesi** — Daha tutarlı ve güvenilir tarayıcı/ekran ile ilgili eylemler için ekran görüntüsü açıklamaları, OCR ve AX ağacı analizi zincirlendi.
- **Yerel Kullanıcı Profili** — Ajan tarafından keşfedilen tercihler ve kullanıcı kimlik bilgileri artık okunabilir bir Markdown profilinde (`UserProfile.md`) kaydediliyor.
- **Performans Sekmesi Yeniden Tasarımı** — Ayarlar altındaki Sağlık ve Analitik sekmeleri, gerçek zamanlı CPU, bellek ve hız kullanım trend grafikleri içeren tek bir sekme altında birleştirildi.
- **Disk Telemetrisi Desteği** — Telemetri raporları artık CPU ve bellek istatistiklerinin yanı sıra önyükleme birimi boş alanını da içeriyor.

### Düzeltilenler
- **Çok Turlu Konuşma Bağlamı** — Aynı konuşma dizisindeki ardışık turlar arasında bağlam kaybı düzeltildi, ajanın anlık bağlamı hatırlaması sağlandı.
- **Model Bağlam Limitleri** — Daha yüksek RAM'li sistemlerde kullanılabilir token pencerelerini yapay olarak kısıtlayan yerel model bağlam bütçesi ölçeklendirme sorunları düzeltildi.
- **Bellek Döngüsü Düzeltmeleri** — Kullanıcı-hatırlama detaylarını ararken (örn. "adımı hatırlıyor musun?") bir araç-çağırma döngüsü tetiklenmesi giderildi.
- **Anahtarlık ve Kimlik Doğrulama Kararlılığı** — Notion/Zapier için OAuth akış geri çağrıları düzeltildi ve yerel test yürütmeleri sırasında silinen Anahtarlık girişleri geri yüklendi.
- **Görev Değiştirme Performansı** — CPU sızıntılarını önlemek için zaman aşımında veya görev iptalinde arka plan işlemleri ve komut yürütmeleri hemen durduruldu.
- **Türkçe Komut Edat Yönlendirmesi** — "üzerinden" içeren Türkçe istemlerin yanlışlıkla matematik/hesaplama yoluna gönderildiği bir yanlış yönlendirme hatası düzeltildi.

## [1.0.3] - 2026-06-19

### Eklenenler
- **Kişisel bellek ve hatırlama** — ajan artık açıkça paylaştığınız bilgileri (geçmiş, özgeçmiş, tercihler) sorduğunuzda güvenilir şekilde hatırlıyor ve gösteriyor; kaydedilen bilgilerin fiilen aranamaz hale gelebildiği derin bir erişim boşluğu kapatıldı
- **Çok dilli dosya/klasör komutları** — "bu klasörü düzenle" tarzı istekler artık sadece Türkçe/İngilizce değil, 13 dilde tanınıyor (ES, FR, DE, PT, IT, RU, ZH, JA, KO, AR, TR/EN'e ek olarak eklendi)
- **MusicDNA rapor eylemleri** — analiz sonuçları artık oluşturulan `.dna.md` / `.report.plist` dosyalarına doğrudan gitmek için "Raporu Aç" ve "Finder'da Göster" düğmeleri içeriyor
- **Telemetri — Supabase entegrasyonu:** tüm telemetri olayları artık kimlik doğrulamalı istekler, yeniden deneme mantığı ve çıkışta senkron flush ile `telemetry_events` üzerinden akıyor
- **Enerji takibi — IOKit tabanlı:** `powermetrics` üzerinden gerçek CPU+GPU+ANE joule ölçümleri, menü çubuğu efor göstergesinde canlı gösteriliyor
- **Analitik varsayılan olarak açık:** açık bir tercih belirtilmediğinde analitik artık varsayılan olarak etkin

### Düzeltilenler
- **Açıklayıcı bir sorudan sonra bağlam kaybı** — ajanın takip sorusuna (örn. "hangi tarih formatı?") cevap vermek daha önce konuşmayı alakasız sonuçlara sürükleyebiliyordu (başıboş bir "ram" alt dizesi eşleşmesi bu yanıtları yanlış yönlendiriyordu); ajan artık cevap verdikten sonra orijinal görevde kalıyor
- **Daha hızlı kişisel-hatırlama yanıtları** — ajan daha önce size söylediğiniz bir şeyi ararken boşa harcanan bir akıl yürütme turu ortadan kaldırıldı
- Apple Music oynatma ve ses kontrolü: onay artık gerçek oynatıcı durumunu yansıtıyor, Music zaten çalışmıyorken sessiz başarısızlıklar düzeltildi
- Telemetri: RAM/çıkarım metrikleri ve kimlik doğrulama artık eski veya sıfır değerler bildirmiyor; başarısız analitik grupları artık sessizce başarısız olmuyor
- Hata ayıklama derlemeleri artık doğru geliştirme ekibiyle imzalanıyor, eksik yetkilendirmeler düzeltildi

## [1.0.2] - 2026-06-03

### Eklenenler
- **Arka plan görev işleme** — bir görev hâlâ çalışırken yeni bir konuşma başlatın; eski konuşma kenar çubuğunda bir ⟳ göstergesiyle kalır ve arka planda devam eder
- **Görev kesintisi** — Durdur düğmesi (ve Escape tuşu) çalışan bir görevi yürütme sırasında iptal eder
- **Model Hub** — tam model kataloğu: 3 sütunlu bir ızgarada 30'dan fazla yerel MLX modeli (Qwen3, Llama 4, Gemma 3/4, Mistral, Devstral, Phi-4, DeepSeek); donanıma duyarlı görüntüleme
- **VLM (Görme) desteği** genişletildi: 48 GB+ sistemler için Qwen2.5-VL 7B eklendi
- Tam dosya listeleri ve RAM gereksinimleriyle **Yardım → Model Kataloğu** dokümantasyon bölümü
- **Lisans derin bağlantısı** — tek tıkla etkinleştirme için `pheron://activate?key=...` URL şeması
- Qwen3 Dense: 0.6B · 1.7B · 4B · 8B · 14B · 32B
- Qwen3 MoE: 30B-A3B · Coder-30B-A3B · Next-80B-A3B · 235B-A22B · Coder-480B-A35B
- Llama 4 Maverick (512 GB)
- Mistral Small 3.2 24B · Devstral Small 24B · Mistral Large 123B · Devstral 2 123B
- DeepSeek V4 Flash (192 GB)
- VLM: Qwen2.5-VL 7B (48 GB+)

### Değişenler
- Oturum başlıkları artık model adı yerine ilk mesajı kullanıyor
- Model Hub VLM bölümü ayrı gösteriliyor
- Ayarlar → AI sekmesi artık Yapılandırma bölümünü içeriyor
- WebSearchTool güvenilirlik iyileştirmeleri

### Düzeltilenler
- Önceden doldurulmuş bir anahtarla açıldığında lisans etkinleştirme penceresi artık doğru şekilde yeniden oluşturuluyor

## [1.0.1] - 2026-06-01

### Değişenler
- Minimum RAM tüm dokümanlarda ve Info.plist'te 16 GB olarak güncellendi

### Düzeltilenler
- Profil panelindeki gizli aktarım Apple ID gösterimi ("Apple Hesabı" + Apple logosu gösteriyor)
- Profil ve Analitik sekmeleri için Ayarlar penceresi yeniden boyutlandırma
- Yardım menüsünde eksik İade Politikası öğesi
- Uygulama içi Yardım paketi yolu (dokümanlar yüklenmiyordu)
- Dokümantasyon arayüzü gezinme yolları genelinde düzeltildi

## [1.0.0] - 2026-06-01
Herkese Açık Sürüm

### Eklenenler
- Supabase kimlik doğrulamasıyla Apple ile Giriş Yap
- Lemon Squeezy ile lisans etkinleştirme

### Düzeltilenler
- Ayarlar penceresi artık sekme içeriğine göre otomatik yeniden boyutlanıyor
- Analitik sekmesi pencere boyutlandırma düzeltmesi (asenkron veri yükleme)
- Profil paneli pencere boyutlandırma düzeltmesi
