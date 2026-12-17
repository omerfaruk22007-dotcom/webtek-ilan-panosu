# Staj ve İş İlanı Panosu

**Geliştirici:** Ömer Faruk Adıgüzel  
**Canlı Site:** https://omerfaruk22007-dotcom.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** `webtek-ilan-panosu` adlı herkese açık depo oluşturuldu ve GitHub Pages üzerinden `main` dalı ile yayına alındı.
- **Adım 1:** Sayfa `header`, `nav`, `main`, `section` ve `footer` etiketleriyle anlamsal HTML5 yapısında kuruldu; `#durum` ve `#ilanlar` öğeleri eklendi.
- **Adım 2:** `#basvuru` başvuru formu HTML5 doğrulama kurallarıyla (`required`, `email`, `url`, `pattern`) oluşturuldu ve `form.js` ile gönderim yönetimi eklendi.
- **Adım 3:** `stil.css` dosyasında `:root` altında `--ton` ve `--ana` CSS özel değişkenleriyle sayfa teması tanımlandı.
- **Adım 4:** `#ilanlar` listesi CSS Grid ile 375 px ekranda tek sütun, 1200 px ekranda çoklu sütun olacak şekilde duyarlı hâle getirildi.
- **Adım 5:** İlan verileri `ilanlar.json` dosyasında 10 ilan olarak düzenlendi ve `app.js` ile `fetch` üzerinden yüklenip `#durum` üzerinde durum yönetimi yapıldı.
- **Adım 6:** `#alan` seçim kutusu ve `#arama` kutusu eklenerek alan ve pozisyon/firma bazlı birlikte çalışan filtreleme eklendi.
- **Adım 7:** Her ilana `.basvur` düğmesi, `#liste-sayisi` sayacı ve `localStorage` üzerinde `basvuracaklarim` anahtarıyla kalıcı liste özelliği eklendi.
- **Adım 8:** Veri çekme işlevi `veri.js` modülüne ayrıldı, `app.js` içinden `import` ile çağrıldı ve `index.html` üzerinde `type="module"` ile bağlandı.

## Yapay Zekâ Kullanımı

Kodlardaki hata kontrollerinde, CSS ızgara düzeninde, `localStorage` ve ES modülü yapılarının düzenlenmesinde yapay zekâdan yardım alındı; çıktılar canlı site üzerinde test edilerek kontrol edildi.
