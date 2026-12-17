# Staj ve İş İlanı Panosu

Web teknolojileri kapsamında HTML, CSS ve JavaScript kullanılarak geliştirilen, dinamik arama/filtreleme ve doğrulamalı başvuru formuna sahip staj ve iş ilanı panosu.

## Canlı Demo

Uygulamayı doğrudan GitHub Pages üzerinden görüntüleyebilirsiniz:  
https://omerfaruk22007-dotcom.github.io/webtek-ilan-panosu/

## Özellikler

- **Dinamik İlan Listeleme:** İlan verileri `ilanlar.json` dosyasından `fetch` API ile çekilir ve duyarlı (responsive) kart düzeninde listelenir.
- **Canlı Arama:** Başlık, kurum, şehir veya çalışma şekline göre Türkçe karakter duyarlı (`toLocaleLowerCase("tr")`) anlık arama yapılır.
- **Alan Filtresi:** İlanlar **Tümü**, **Ön yüz**, **Arka uç**, **Veri** ve **Mobil** kategorilerine göre filtrelenebilir.
- **İlan Sayacı ve Erişilebilirlik:** Gösterilen ilan sayısı `aria-live="polite"` ile anlık güncellenir; eşleşme yoksa bilgilendirme mesajı gösterilir.
- **Doğrulamalı Başvuru Formu:**
  - Ad soyad, e-posta, GitHub/CV bağlantısı (`url`), ilgi alanı seçimi ve onay kutusu doğrulaması
  - Cep telefonu alanı için `05` ile başlayan 11 haneli numara kontrolü (`pattern="05[0-9]{9}"`)
  - Gönderim sonrası sayfa yenilenmeden `"Başvurunuz alındı."` mesajı gösterilir ve form temizlenir *(istemci taraflıdır; veriler bir sunucuya kaydedilmez)*.

## Kullanılan Teknolojiler

- HTML5
- CSS3 (CSS değişkenleri, Flexbox ve Grid düzeni)
- JavaScript (ES6+, Fetch API)
- JSON
- GitHub Pages

## Dosya Yapısı

```text
webtek-ilan-panosu/
├── index.html      # Sayfa yapısı, filtreleme alanı ve başvuru formu
├── stil.css        # Renk teması, grid ilan kartları ve form stilleri
├── ilanlar.json    # 6 adet örnek staj ve iş ilanı verisi
├── ilanlar.js      # JSON verisini yükleme, kart oluşturma, arama ve filtreleme
└── form.js         # Başvuru formu gönderim kontrolü ve durum mesajı
```

## Yerelde Çalıştırma

İlanlar `fetch("ilanlar.json")` ile yüklendiği için `index.html` dosyasını doğrudan çift tıklayarak (`file://`) açmak tarayıcı güvenlik kısıtlamasına takılır. Yerel bir sunucu üzerinden çalıştırmanız gerekir:

1. Depoyu bilgisayarınıza indirin veya klonlayın:
   ```bash
   git clone [https://github.com/omerfaruk22007-dotcom/webtek-ilan-panosu.git](https://github.com/omerfaruk22007-dotcom/webtek-ilan-panosu.git)
   cd webtek-ilan-panosu
   ```
2. Proje klasöründe bir yerel sunucu başlatın (örnek: Python ile):
   ```bash
   python -m http.server 8000
   ```
   *(Alternatif olarak VS Code **Live Server** eklentisi de kullanılabilir.)*
3. Tarayıcıda `http://localhost:8000` adresini açın.

## Geliştirici

**Ömer Faruk Adıgüzel** — 2026
