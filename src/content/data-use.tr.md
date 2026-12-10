# Veri Kullanım Politikası

*Yürürlük tarihi: 1 Haziran 2026*

*Bu metin İngilizce aslının çevirisidir; aralarında bir fark olursa İngilizce sürüm geçerlidir.*

Pheron Agent, **Bağımsız Cihaz Üzerinde Çalışan Mimari** ile geliştirilmiştir. Bu politika, uygulamayı kullanırken verilerin nasıl kullanıldığını, saklandığını ve işlendiğini açıklar.

---

## 1. Cihaz Üzerinde Hesaplama ve Veri Göndermeme İlkesi

Pheron Agent, yerel model çıkarımını Apple'ın MLX çerçevesi aracılığıyla Apple Neural Engine ve GPU üzerinde çalıştırır.

- **Çıkarım Verileri**: Tüm istemler, dosya içerikleri, terminal yürütme geçmişleri ve sistem günlükleri %100 cihaz üzerinde işlenir. Hiçbir şey harici sunuculara iletilmez.
- **Bağlamın Korunması**: Beş katmanlı bir bellek sistemi (kullanıcı kimliği, günlük notlar, bir bilgi tabanı, oturumlar arası geçmiş ve öğrenilmiş alışkanlıklar) tamamen cihaz üzerinde — çoğunlukla düz Markdown dosyaları olarak, oturum geçmişi için bir plist ve alışkanlıklar için bir SQLite veritabanıyla — `~/Library/Application Support/PheronAgent/` altında saklanır.

---

## 2. API Anahtarları ve Hassas Verilerin Saklanması

macOS'ta en yüksek güvenliği sağlamak için tüm hassas yapılandırma anahtarları ve kimlik bilgileri uygulama depolamasından ayrı tutulur:

- **Anahtar Zinciri'nde Saklama**: Bağladığınız hizmetlerin API anahtarları (GitHub veya Brave Search gibi) güvenli macOS Anahtar Zinciri'nde saklanır.
- **Yapılandırma Plist'i**: Hassas olmayan ayarlar ve API uç noktaları standart bir plist dosyasına (`vault.plist`) kaydedilir ve Anahtar Zinciri öğelerine benzersiz tanımlayıcılarla başvurur.
- **Güvenlik Nöbetçisi**: Uygulama, yapılandırma metin dosyalarındaki düz metin gizli anahtarları doğrudan okumaz veya ayrıştırmaz.

---

## 3. Uzak Hizmetler ve İsteğe Bağlı Entegrasyonlar

Başlıca ağ bağlantıları aşağıda özetlenmiştir; tam liste [Gizlilik Politikası](/privacy/tr)'ndadır ve ikisi arasında bir fark olursa Gizlilik Politikası geçerlidir.

1. **Kimlik Doğrulama**: Uygulamaya giriş Apple ile Giriş Yap ile yapılır. Altyapımız (AB'de barındırılan Supabase), hesap durumunuzu doğrulamak için kullanıcı kimliğinizi ve e-postanızı, bir lisansı etkinleştirdiğinizde de lisans anahtarınızı, etkinleştirme kimliğini ve Mac adını saklar.
2. **Lisans Doğrulama**: Lemon Squeezy, çevrimiçiyken her uygulama açılışında anahtar doğrulamasını yapar (uygulama çevrimdışıyken son başarılı doğrulamadan itibaren 7 güne kadar çalışmaya devam eder) ve yalnızca lisans anahtarı metnini ve cihazınızın ana bilgisayar adını doğrular. Satın alma ve fatura kayıtlarınız Lemon Squeezy tarafından kendi gizlilik politikasına göre saklanır; bu verileri kaldırmak için bize gönderdiğiniz silme talebine ek olarak doğrudan Lemon Squeezy ile iletişime geçin.
3. **Güncelleme Denetimleri**: Sparkle çerçevesi yeni sürümleri denetler. Otomatik güncellemeleri ayarlar menüsünden kapatabilirsiniz.
4. **Bulut Çıkarımı (İsteğe Bağlı)**: Harici API sağlayıcılarını açıkça ekleyip yapılandırırsanız, istem içerikleri ilgili üçüncü taraf modellere gönderilir. Bu varsayılan olarak kapalıdır ve açıkça gösterilir.

---

## 4. Kullanıcı Denetimi ve Veri Taşınabilirliği

Tüm veriler yerel diskinizde bulunduğu için denetim tamamen sizdedir:

- **Elle Silme**: Tüm sohbet geçmişini, öğrenilmiş beceri betiklerini (`.skill.md`) ve bellek veritabanlarını **Settings → Privacy** üzerinden anında temizleyebilirsiniz.
- **Veri Silme**: Uygulamayı kaldırmak ve `~/Library/Application Support/PheronAgent/` klasörünü silmek, bilgisayarınızdaki tüm verileri tamamen siler.

Veri kullanımıyla ilgili sorularınız için **support@pheronagent.com** adresinden bize ulaşın.
