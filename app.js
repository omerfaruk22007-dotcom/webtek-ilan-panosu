import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";


const ALAN_ADLARI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  "veri": "Veri",
  "sistem": "Sistem"
};

const durumEl = document.getElementById("durum");
const listeEl = document.getElementById("ilanlar");
const alanEl = document.getElementById("alan");
const aramaEl = document.getElementById("arama");
const listeSayisiEl = document.getElementById("liste-sayisi");

let tumIlanlar = [];
let basvuracaklarim = listeyiOku();

function listeyiOku() {
  try {
    const kayit = localStorage.getItem(ANAHTAR);
    const dizi = kayit ? JSON.parse(kayit) : [];
    return Array.isArray(dizi) ? dizi.map(Number) : [];
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  if (listeSayisiEl) {
    listeSayisiEl.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
  }
}

function durum(tip, metin) {
  if (!durumEl) return;
  durumEl.dataset.durum = tip;
  durumEl.textContent = metin;
}

function ciz(liste) {
  listeEl.textContent = "";

  if (liste.length === 0) {
    durum("bos", "Arama kriterlerine uygun ilan bulunamadı.");
    return;
  }

  durum("veri", `${liste.length} ilan gösteriliyor.`);

  liste.forEach((ilan) => {
    const id = Number(ilan.id);
    const listede = basvuracaklarim.includes(id);

    const kart = document.createElement("li");
    kart.className = "ilan-karti";

    const etiket = document.createElement("span");
    etiket.className = "etiket";
    etiket.textContent = ALAN_ADLARI[ilan.alan] || ilan.alan;

    const baslik = document.createElement("h3");
    baslik.textContent = ilan.pozisyon;

    const firma = document.createElement("p");
    const firmaEtiket = document.createElement("strong");
    firmaEtiket.textContent = "Firma: ";
    firma.append(firmaEtiket, ilan.firma);

    const sehir = document.createElement("p");
    const sehirEtiket = document.createElement("strong");
    sehirEtiket.textContent = "Şehir: ";
    sehir.append(sehirEtiket, `${ilan.sehir} (${ilan.calisma})`);

    const tarih = document.createElement("p");
    const tarihEtiket = document.createElement("strong");
    tarihEtiket.textContent = "Son tarih: ";
    tarih.append(tarihEtiket, ilan.sonTarih);

    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.className = listede ? "basvur ekli" : "basvur";
    dugme.dataset.id = String(id);
    dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";

    kart.append(etiket, baslik, firma, sehir, tarih, dugme);
    listeEl.appendChild(kart);
  });
}

function suzVeCiz() {
  const seciliAlan = alanEl?.value || "";
  const aranan = (aramaEl?.value || "").trim().toLocaleLowerCase("tr");

  const suzulenler = tumIlanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const metin = `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr");
    const aramaUygun = aranan === "" || metin.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ciz(suzulenler);
}

listeEl.addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id);
  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((item) => item !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  sayaciGuncelle();
  suzVeCiz();
});

alanEl?.addEventListener("change", suzVeCiz);
aramaEl?.addEventListener("input", suzVeCiz);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor...");

  try {
    tumIlanlar = await ilanlariGetir(ADRES);
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
