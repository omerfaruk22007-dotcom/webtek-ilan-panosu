let tumIlanlar = [];

function ilanlariCiz(ilanListesi) {
  const liste = document.getElementById("ilanlar");
  const sayac = document.getElementById("ilan-sayisi");
  if (!liste) return;

  liste.textContent = "";

  if (sayac) {
    sayac.textContent = `${ilanListesi.length} ilan gösteriliyor.`;
  }

  if (ilanListesi.length === 0) {
    const bos = document.createElement("li");
    bos.textContent = "Arama kriterlerine uygun ilan bulunamadı.";
    liste.appendChild(bos);
    return;
  }

  ilanListesi.forEach((ilan) => {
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
}

function ilanlariFiltrele() {
  const aramaKutusu = document.getElementById("arama");
  const alanSecim = document.getElementById("alan-filtre");

  const aranan = (aramaKutusu?.value || "").trim().toLocaleLowerCase("tr");
  const seciliAlan = alanSecim?.value || "";

  const suzulenler = tumIlanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const metin = `${ilan.baslik} ${ilan.kurum} ${ilan.sehir} ${ilan.calisma}`
      .toLocaleLowerCase("tr");
    const aramaUygun = aranan === "" || metin.includes(aranan);

    return alanUygun && aramaUygun;
  });

  ilanlariCiz(suzulenler);
}

async function ilanlariYukle() {
  const liste = document.getElementById("ilanlar");
  if (!liste) return;
 
  liste.textContent = "İlanlar yükleniyor...";

  try {
    const yanit = await fetch("ilanlar.json");
    if (!yanit.ok) {
      throw new Error("Dosya okunamadı: HTTP " + yanit.status);
    }

    tumIlanlar = await yanit.json();
    ilanlariCiz(tumIlanlar);
  } catch (hata) {
    liste.textContent =
      "İlanlar yüklenemedi. Sayfayı yerel sunucu veya GitHub Pages üzerinden açın.";
    console.error("İlan yükleme hatası:", hata);
  }
}

document.getElementById("arama")?.addEventListener("input", ilanlariFiltrele);
document.getElementById("alan-filtre")?.addEventListener("change", ilanlariFiltrele);

ilanlariYukle();
