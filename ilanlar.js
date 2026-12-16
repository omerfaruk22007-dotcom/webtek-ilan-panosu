async function ilanlariYukle() {
  const liste = document.getElementById("ilanlar");
  if (!liste) return;

  liste.textContent = "İlanlar yükleniyor...";

  try {
    const yanit = await fetch("ilanlar.json");
    if (!yanit.ok) {
      throw new Error("Dosya okunamadı: HTTP " + yanit.status);
    }

    const ilanlar = await yanit.json();
    liste.textContent = "";

    ilanlar.forEach((ilan) => {
      const kart = document.createElement("li");
      kart.className = "ilan-karti";

      const etiket = document.createElement("span");
      etiket.className = "etiket";
      etiket.textContent = ilan.alan;

      const baslik = document.createElement("h3");
      baslik.textContent = ilan.baslik;

      const kurum = document.createElement("p");
      const kurumEtiket = document.createElement("strong");
      kurumEtiket.textContent = "Kurum: ";
      kurum.append(kurumEtiket, ilan.kurum);

      const sehir = document.createElement("p");
      const sehirEtiket = document.createElement("strong");
      sehirEtiket.textContent = "Şehir: ";
      sehir.append(sehirEtiket, `${ilan.sehir} (${ilan.calisma})`);

      const tarih = document.createElement("p");
      const tarihEtiket = document.createElement("strong");
      tarihEtiket.textContent = "Son tarih: ";
      tarih.append(tarihEtiket, ilan.sonTarih);

      kart.append(etiket, baslik, kurum, sehir, tarih);
      liste.appendChild(kart);
    });
  } catch (hata) {
    liste.textContent =
      "İlanlar yüklenemedi. Sayfayı yerel sunucu veya GitHub Pages üzerinden açın.";
    console.error("İlan yükleme hatası:", hata);
  }
}

ilanlariYukle();