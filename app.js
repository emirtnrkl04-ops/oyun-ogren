const $ = (id) => document.getElementById(id);
const yaz = (m) => ($("durum").textContent = m);

(async () => {
  const r = await fetch("/.netlify/functions/config");
  if (!r.ok) return yaz("Supabase bağlantısı henüz ayarlanmadı.");
  const { url, key, adClient, adSlot } = await r.json();
  const db = supabase.createClient(url, key);
  let oyunlar = [];

  const ciz = () => {
    const q = $("ara").value.toLocaleLowerCase("tr");
    const liste = oyunlar.filter((o) =>
      o.title.toLocaleLowerCase("tr").includes(q) &&
      (!$("sinif").value || o.class_id == $("sinif").value) &&
      (!$("ders").value || o.subject_id == $("ders").value));
    $("oyunlar").replaceChildren(...liste.map((o) => {
      const k = document.createElement("div"), a = document.createElement("a");
      k.className = "kart";
      a.textContent = o.title + (o.is_premium ? " (Premium)" : "");
      if (o.url.startsWith("/")) a.href = o.url;
      k.append(a);
      return k;
    }));
    if (!liste.length) $("oyunlar").textContent = "Henüz oyun yok.";
  };

  const yukle = async () => {
    const { data, error } = await db.from("games").select("*").order("created_at", { ascending: false });
    if (error) return yaz("Oyunlar alınamadı: " + error.message);
    oyunlar = data; yaz(""); ciz();
  };

  for (const [tablo, secim] of [["classes", "sinif"], ["subjects", "ders"]]) {
    const { data } = await db.from(tablo).select("*").order("id");
    (data || []).forEach((x) => $(secim).add(new Option(x.name, x.id)));
  }
  ["ara", "sinif", "ders"].forEach((id) => ($(id).oninput = ciz));

  // Reklam yalnızca gerçek AdSense kimlikleri varsa ve kullanıcı Pro değilse gösterilir.
  let reklamVar = false;
  const reklam = async (s) => {
    if (!adClient || !adSlot) return;
    const { data } = s ? await db.from("memberships").select("premium_until").gt("premium_until", new Date().toISOString()) : { data: [] };
    $("reklam").hidden = !!data?.length;
    if (data?.length || reklamVar) return;
    reklamVar = true;
    const ins = document.createElement("ins");
    ins.className = "adsbygoogle"; ins.style.display = "block";
    Object.assign(ins.dataset, { adClient, adSlot, adFormat: "auto", tagForChildDirectedTreatment: "1" });
    $("reklam").append(ins);
    (window.adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = 1;
    window.adsbygoogle.push({});
    const js = document.createElement("script");
    js.async = true; js.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + adClient;
    document.head.append(js);
  };

  db.auth.onAuthStateChange((olay, s) => {
    $("hesap").hidden = !!s;
    $("oturum").hidden = !s;
    $("kim").textContent = s ? "Giriş yapıldı: " + s.user.email : "";
    if (olay === "PASSWORD_RECOVERY") $("yeni").hidden = false;
    setTimeout(yukle);
    setTimeout(() => reklam(s));
  });

  $("hesap").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, is = e.submitter.value;
    const email = f.email.value, password = f.sifre.value;
    if (is !== "unuttum" && !password) return yaz("Şifre girin.");
    const { error } =
      is === "giris" ? await db.auth.signInWithPassword({ email, password }) :
      is === "kayit" ? await db.auth.signUp({ email, password, options: {
        emailRedirectTo: location.origin, data: { full_name: f.ad.value, role: f.rol.value } } }) :
      await db.auth.resetPasswordForEmail(email, { redirectTo: location.origin });
    yaz(error ? "Hata: " + error.message : is === "giris" ? "" : "E-postanızı kontrol edin.");
  };
  $("cikis").onclick = () => db.auth.signOut();
  $("yeni").onsubmit = async (e) => {
    e.preventDefault();
    const { error } = await db.auth.updateUser({ password: e.target.sifre.value });
    yaz(error ? "Hata: " + error.message : "Şifre değiştirildi.");
    if (!error) e.target.hidden = true;
  };
})().catch((e) => yaz("Bağlantı hatası: " + e.message));
