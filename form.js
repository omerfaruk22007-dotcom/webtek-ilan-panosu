const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

form.addEventListener("submit", function (olay) {
  olay.preventDefault(); // Sayfanın yenilenmesini engeller
  ileti.textContent = "Başvurunuz alındı.";
  form.reset(); // Form kutularını temizler
});