(() => {
const E = (id) => document.getElementById(id);
const oku = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const yazK = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const liste = [];
const ekle = (sinif, ad, url, ikon, ders = "Matematik") => liste.push({ sinif, ad, url, ikon, ders });
const ikonlar = ["🔷", "🔢", "➗", "📐", "📊", "🎲", "🧩", "📏"];
for (const g in OYUN) OYUN[g].forEach((o, i) => ekle(+g, o[0], `orta.html#${g}-${i}`, ikonlar[i % 8]));
[["Küme Avcısı","🔢"],["Grafik Eşleştir","📈"],["Üçgen Atölyesi","📐"],["Ölçek Ustası","🔍"],["Algoritma Sırala","🧠"],["Veri Kur","📊"],["Zar Deneyi","🎲"]]
  .forEach(([a, k], i) => ekle(9, a, `mat9.html#${i + 1}`, k));
ekle(9, "Fonksiyon Laboratuvarı", "fonksiyon.html", "🧪");
ekle(8, "3D Geometri Laboratuvarı", "geometri3d.html", "🧊");

let secili = "";
const renk = { 5: "#0d9488", 6: "#2563eb", 7: "#7c3aed", 8: "#db2777", 9: "#ea580c" };
["Matematik","Fizik","Kimya","Biyoloji","Fen Bilimleri","Türkçe","Edebiyat","Tarih","Coğrafya","İngilizce","Geometri"]
  .forEach((d) => E("ders").add(new Option(d, d)));

function el(t, ic, yazi) { const e = document.createElement(t); if (yazi) e.textContent = yazi; ic.append(e); return e; }
function ac(o) { yazK("son", [o.url, ...oku("son").filter((u) => u !== o.url)].slice(0, 5)); }
function kart(o) {
  const k = document.createElement("article"), fav = oku("fav"); k.className = "kart";
  const c = el("div", k, o.ikon); c.className = "kapak"; c.style.background = renk[o.sinif] || "#334155";
  el("h3", k, o.ad);
  el("small", k, `${o.sinif ? o.sinif + ". sınıf · " : ""}${o.ders}${oku("son").includes(o.url) ? " · son oynanan" : ""}`);
  const alt = el("div", k); alt.className = "alt";
  const a = el("a", alt, "Oyna"); a.href = o.url; a.onclick = () => ac(o);
  const f = el("button", alt, fav.includes(o.url) ? "★" : "☆"); f.setAttribute("aria-label", "Favori");
  f.onclick = () => { yazK("fav", fav.includes(o.url) ? fav.filter((u) => u !== o.url) : [...fav, o.url]); ciz(); };
  return k;
}
function ciz() {
  const q = E("ara").value.toLocaleLowerCase("tr"), fav = oku("fav");
  const s = liste.filter((o) => o.ad.toLocaleLowerCase("tr").includes(q) && o.ders === E("ders").value &&
    (!secili || (secili === "fav" ? fav.includes(o.url) : o.sinif === secili)));
  E("oyunlar").replaceChildren(...s.map(kart));
  E("sayi").textContent = s.length ? `${s.length} oyun` : "Bu seçimde henüz oyun yok.";
}
[["", "Tümü"], ...[5,6,7,8,9,10,11,12].map((n) => [n, n + ". sınıf"]), ["fav", "★ Favoriler"]].forEach(([v, t]) => {
  const b = el("button", E("sinif"), t); if (v === "") b.className = "sec";
  b.onclick = () => { secili = v; [...E("sinif").children].forEach((x) => (x.className = x === b ? "sec" : "")); ciz(); };
});
E("ara").oninput = E("ders").onchange = ciz;

const gun = liste[Math.floor(Date.now() / 864e5) % liste.length];
el("h2", E("gunun"), `${gun.ikon} Günün oyunu: ${gun.sinif}. sınıf · ${gun.ad}`);
const g = el("a", E("gunun"), "Hemen oyna"); g.className = "btn"; g.href = gun.url; g.onclick = () => ac(gun);

const egri = () => { const a = +E("ga").value, h = +E("gh").value;
  E("egri").setAttribute("points", Array.from({ length: 41 }, (_, i) => { const x = i / 2 - 10; return `${x},${-a * Math.abs(x - h)}`; }).join(" "));
  E("formul").textContent = `y = ${a} · |x − (${h})|`; };
E("ga").oninput = E("gh").oninput = egri; egri(); ciz();
window.katalog = { ekle, ciz };
})();
