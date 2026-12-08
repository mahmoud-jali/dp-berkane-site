// =====================================================================
//  Données d'exemple (FR + AR)
// =====================================================================
const NEWS = [
  { cat: "examens", date: "05/12/2026", icon: "📚", bg: "#e3eefb",
    fr: { title: "Calendrier des examens normalisés 2026‑2027",
          text: "Publication du calendrier des examens du baccalauréat et du certificat d'études primaires." },
    ar: { title: "جدولة الامتحانات الإشهادية 2026‑2027",
          text: "نشر جدولة امتحانات البكالوريا وشهادة الدروس الابتدائية." } },
  { cat: "activites", date: "28/11/2026", icon: "⚽", bg: "#fdf1d6",
    fr: { title: "Cross provincial du sport scolaire",
          text: "Plus de 600 élèves ont participé au cross provincial organisé à Berkane." },
    ar: { title: "العدو الريفي الإقليمي للرياضة المدرسية",
          text: "شارك أكثر من 600 تلميذ وتلميذة في العدو الريفي الإقليمي المنظم ببركان." } },
  { cat: "annonces", date: "20/11/2026", icon: "📢", bg: "#fbe3e4",
    fr: { title: "Campagne de lutte contre l'abandon scolaire",
          text: "Lancement de la campagne provinciale « Tous à l'école » dans les communes rurales." },
    ar: { title: "حملة محاربة الهدر المدرسي",
          text: "إطلاق الحملة الإقليمية « الكل إلى المدرسة » بالجماعات القروية." } },
  { cat: "activites", date: "14/11/2026", icon: "🔬", bg: "#e3eefb",
    fr: { title: "Olympiades provinciales des sciences",
          text: "Les lauréats représenteront la province lors de la phase régionale à Oujda." },
    ar: { title: "الأولمبياد الإقليمية للعلوم",
          text: "سيمثل المتوجون الإقليم في الإقصائيات الجهوية بوجدة." } },
  { cat: "annonces", date: "08/11/2026", icon: "🧒", bg: "#efe6fb",
    fr: { title: "Extension du préscolaire",
          text: "Ouverture de nouvelles classes de préscolaire dans plusieurs écoles de la province." },
    ar: { title: "توسيع التعليم الأولي",
          text: "افتتاح أقسام جديدة للتعليم الأولي بعدد من مدارس الإقليم." } },
  { cat: "examens", date: "01/11/2026", icon: "📝", bg: "#e3eefb",
    fr: { title: "Inscription aux examens libres",
          text: "Les candidats libres peuvent déposer leur dossier jusqu'à la date limite annoncée." },
    ar: { title: "التسجيل في امتحانات المترشحين الأحرار",
          text: "يمكن للمترشحين الأحرار إيداع ملفاتهم إلى غاية آخر أجل معلن عنه." } },
];

const SCHOOLS = [
  { fr: "École Al Massira",            ar: "مدرسة المسيرة",            cycle: "Primaire", commune: "Berkane" },
  { fr: "École Ibn Khaldoun",          ar: "مدرسة ابن خلدون",          cycle: "Primaire", commune: "Saïdia" },
  { fr: "École Al Amal",               ar: "مدرسة الأمل",              cycle: "Primaire", commune: "Ahfir" },
  { fr: "École Annour",                ar: "مدرسة النور",              cycle: "Primaire", commune: "Aklim" },
  { fr: "Collège Al Farabi",           ar: "إعدادية الفارابي",          cycle: "Collège",  commune: "Berkane" },
  { fr: "Collège Ibn Rochd",           ar: "إعدادية ابن رشد",           cycle: "Collège",  commune: "Ahfir" },
  { fr: "Collège Al Andalous",         ar: "إعدادية الأندلس",           cycle: "Collège",  commune: "Ain Reggada" },
  { fr: "Lycée Abdelkrim Al Khattabi", ar: "ثانوية عبد الكريم الخطابي", cycle: "Lycée",    commune: "Berkane" },
  { fr: "Lycée Ibn Sina",              ar: "ثانوية ابن سينا",           cycle: "Lycée",    commune: "Saïdia" },
  { fr: "Lycée Al Kindi",              ar: "ثانوية الكندي",             cycle: "Lycée",    commune: "Aklim" },
];

// =====================================================================
//  Traductions arabes (le français est lu directement dans la page)
// =====================================================================
const AR = {
  demo: "⚠️ نموذج غير رسمي – موقع تجريبي. جميع المعلومات والأرقام ووسائل الاتصال وهمية.",
  topbarAlt: "Direction Provinciale de Berkane",
  logo: "م.إ",
  brandTitle: "المديرية الإقليمية لبركان",
  brandSub: "التربية الوطنية والتعليم الأولي والرياضة",
  navHome: "الرئيسية", navDir: "المديرية", navNews: "المستجدات",
  navServices: "الخدمات", navSchools: "المؤسسات", navContact: "اتصل بنا",
  tickerLabel: "آخر الأخبار",
  eyebrow: "إقليم بركان · جهة الشرق",
  heroTitle: "مدرسة ذات جودة لجميع تلاميذ إقليم بركان",
  heroLead: "معلومات، خدمات إلكترونية، مستجدات ودليل المؤسسات التعليمية بالإقليم.",
  heroBtn1: "الخدمات الإلكترونية", heroBtn2: "آخر المستجدات",
  quickTitle: "ولوج سريع",
  q1: "🎓 نتائج الامتحانات", q2: "📝 التسجيل المدرسي", q3: "📅 المقرر التنظيمي للسنة الدراسية",
  q4: "💼 المباريات والتوظيف", q5: "📨 الشكايات",
  credit: "صورة: بركان، ساحة البرتقالة — DimaCharq،",
  st1: "مؤسسة تعليمية", st2: "تلميذ(ة)", st3: "أستاذ(ة)", st4: "جماعة",
  stNote: "* أرقام وهمية على سبيل المثال.",
  dirTitle: "المديرية الإقليمية",
  dirP1: "تعمل المديرية الإقليمية لبركان، التابعة للأكاديمية الجهوية للتربية والتكوين لجهة الشرق، على تنزيل السياسة التربوية الوطنية على مستوى الإقليم.",
  dirP2: "وتتولى قيادة وتأطير وتتبع مؤسسات التعليم الأولي والابتدائي والثانوي الإعدادي والتأهيلي.",
  c1: "تنزيل خارطة الطريق لإصلاح المنظومة التربوية 2022‑2026",
  c2: "تعميم التعليم الأولي ومحاربة الهدر المدرسي",
  c3: "تطوير الرياضة المدرسية والأنشطة الموازية",
  c4: "مواكبة الأساتذة والتكوين المستمر",
  motTitle: "كلمة المدير الإقليمي",
  motText: "« أولويتنا هي ضمان مدرسة ذات جودة، دامجة ومنفتحة على محيطها، لكل طفل في الإقليم. »",
  motSign: "— المدير الإقليمي",
  newsTitle: "المستجدات",
  fAll: "الكل", fExam: "الامتحانات", fAct: "الأنشطة", fAnn: "إعلانات",
  srvTitle: "الخدمات",
  s1t: "النتائج", s1p: "الاطلاع على نتائج الامتحانات الإشهادية.",
  s2t: "التسجيل", s2p: "مساطر تسجيل وانتقال التلاميذ.",
  s3t: "الموارد البشرية", s3p: "الحركات الانتقالية، الشواهد والطلبات الإدارية.",
  s4t: "الرياضة المدرسية", s4p: "المنافسات والجمعيات الرياضية المدرسية.",
  s5t: "التعليم الأولي", s5p: "تعميم التعليم الأولي وتحسين جودته.",
  s6t: "الدعم الاجتماعي", s6p: "تيسير، المطاعم المدرسية، الداخليات والنقل المدرسي.",
  schTitle: "دليل المؤسسات التعليمية",
  schSearch: "ابحث عن مؤسسة…",
  allCycles: "جميع الأسلاك",
  "cyc_Primaire": "ابتدائي", "cyc_Collège": "إعدادي", "cyc_Lycée": "تأهيلي",
  allCommunes: "جميع الجماعات",
  "com_Berkane": "بركان", "com_Saïdia": "السعيدية", "com_Ahfir": "أحفير",
  "com_Aklim": "أكليم", "com_Ain Reggada": "عين الركادة",
  thName: "المؤسسة", thCycle: "السلك", thCommune: "الجماعة",
  schNote: "* لائحة على سبيل المثال.",
  noSchool: "لا توجد أي مؤسسة.",
  ctTitle: "اتصل بنا",
  ctAddr: "<strong>العنوان:</strong> المديرية الإقليمية، بركان، المغرب",
  ctTel: "الهاتف:", ctMail: "البريد الإلكتروني:",
  ctHours: "<strong>أوقات العمل:</strong> من الاثنين إلى الجمعة، 8:30 – 16:30",
  fTitle: "أرسل رسالة", fName: "الاسم الكامل", fEmail: "البريد الإلكتروني",
  fSubject: "الموضوع", fo1: "طلب معلومات", fo2: "شكاية", fo3: "أخرى",
  fMsg: "الرسالة", fSend: "إرسال",
  formErr: "المرجو ملء جميع الحقول بشكل صحيح.",
  formOk: "شكراً! تم إرسال رسالتك (تجريبي).",
  ftTitle: "المديرية الإقليمية لبركان",
  ftSub: "وزارة التربية الوطنية والتعليم الأولي والرياضة<br>الأكاديمية الجهوية للتربية والتكوين لجهة الشرق",
  ftLinks: "روابط مفيدة", ftMin: "الوزارة", ftMassar: "مسار", ftTice: "تعليم تيس",
  ftAlt: "<strong>Direction Provinciale de Berkane</strong><p>Ministère de l'Éducation Nationale, du Préscolaire et des Sports</p>",
  copy: "المديرية الإقليمية لبركان — موقع تجريبي",
  readMore: "اقرأ المزيد ←",
  pause: "إيقاف شريط الأخبار", play: "تشغيل شريط الأخبار",
  tag_examens: "امتحانات", tag_activites: "أنشطة", tag_annonces: "إعلانات",
};

// Textes français utilisés uniquement par le script
const FR_EXTRA = {
  noSchool: "Aucun établissement trouvé.",
  formErr: "Veuillez remplir correctement tous les champs.",
  formOk: "Merci ! Votre message a bien été envoyé (démonstration).",
  readMore: "Lire la suite →",
  pause: "Mettre en pause le fil d'actualité", play: "Reprendre le fil d'actualité",
  tag_examens: "Examens", tag_activites: "Activités", tag_annonces: "Annonces",
};

// Sauvegarde des textes français d'origine de la page
const FR = { ...FR_EXTRA };
document.querySelectorAll("[data-i18n]").forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("[data-i18n-ph]").forEach(el => { FR[el.dataset.i18nPh] = el.placeholder; });

let lang = "fr";
const t = key => (lang === "ar" ? AR : FR)[key] ?? FR[key] ?? key;

// =====================================================================
//  Menu mobile
// =====================================================================
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// =====================================================================
//  Actualités
// =====================================================================
const newsEl = document.getElementById("news");
let currentFilter = "all";
function renderNews() {
  newsEl.innerHTML = NEWS
    .filter(n => currentFilter === "all" || n.cat === currentFilter)
    .map(n => `
      <article class="card">
        <div class="card-img" style="background:${n.bg}">${n.icon}</div>
        <div class="card-body">
          <div class="card-meta"><span class="tag">${t("tag_" + n.cat)}</span><span dir="ltr">${n.date}</span></div>
          <h3>${n[lang].title}</h3>
          <p>${n[lang].text}</p>
          <a href="#actualites">${t("readMore")}</a>
        </div>
      </article>`).join("");
}
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderNews();
  });
});

// =====================================================================
//  Fil d'actualité défilant
// =====================================================================
const ticker = document.querySelector(".ticker");
const track = document.getElementById("ticker-track");
const pauseBtn = document.getElementById("ticker-pause");
function renderTicker() {
  const sep = '<span class="t-sep" aria-hidden="true">◆</span>';
  const items = NEWS.map(n =>
    `<a href="#actualites"><span class="t-date" dir="ltr">${n.date}</span>${n[lang].title}</a>`
  ).join(sep);
  // Contenu dupliqué pour une boucle continue sans saut
  track.innerHTML = `<div>${items}${sep}</div><div aria-hidden="true">${items}${sep}</div>`;
  track.style.gap = "0";
  // Redémarre l'animation et garde une vitesse constante (~60 px/s)
  track.style.animation = "none";
  requestAnimationFrame(() => {
    track.style.animation = "";
    track.style.setProperty("--ticker-duration", `${track.scrollWidth / 2 / 60}s`);
  });
  updatePauseLabel();
}
function updatePauseLabel() {
  const paused = ticker.classList.contains("paused");
  pauseBtn.textContent = paused ? "▶" : "⏸";
  pauseBtn.setAttribute("aria-pressed", paused);
  pauseBtn.setAttribute("aria-label", t(paused ? "play" : "pause"));
}
pauseBtn.addEventListener("click", () => {
  ticker.classList.toggle("paused");
  updatePauseLabel();
});

// =====================================================================
//  Annuaire
// =====================================================================
const search = document.getElementById("search");
const cycle = document.getElementById("cycle");
const commune = document.getElementById("commune");
const tbody = document.getElementById("schools");
function renderSchools() {
  const q = search.value.trim().toLowerCase();
  const rows = SCHOOLS.filter(s =>
    (s.fr.toLowerCase().includes(q) || s.ar.includes(q)) &&
    (!cycle.value || s.cycle === cycle.value) &&
    (!commune.value || s.commune === commune.value));
  tbody.innerHTML = rows.length
    ? rows.map(s => `<tr><td>${s[lang]}</td><td>${t("cyc_" + s.cycle)}</td><td>${t("com_" + s.commune)}</td></tr>`).join("")
    : `<tr><td colspan="3" class="empty">${t("noSchool")}</td></tr>`;
}
[search, cycle, commune].forEach(el => el.addEventListener("input", renderSchools));

// =====================================================================
//  Compteurs animés
// =====================================================================
const counters = document.querySelectorAll(".num");
const fmt = n => n.toLocaleString(lang === "ar" ? "ar-MA" : "fr-FR");
const animate = el => {
  const target = +el.dataset.target;
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / 1500, 1);
    el.textContent = fmt(Math.floor(target * p));
    if (p < 1) requestAnimationFrame(step);
    else el.dataset.done = "1";
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
}, { threshold: .5 });
counters.forEach(c => io.observe(c));

// =====================================================================
//  Formulaire de contact (démo, sans envoi réel)
// =====================================================================
const form = document.getElementById("contact-form");
const msg = form.querySelector(".form-msg");
let formState = "";
form.addEventListener("submit", e => {
  e.preventDefault();
  formState = form.checkValidity() ? "formOk" : "formErr";
  msg.textContent = t(formState);
  msg.className = "form-msg " + (formState === "formOk" ? "ok" : "err");
  if (formState === "formOk") form.reset();
});

// =====================================================================
//  Changement de langue FR / AR
// =====================================================================
const langBtn = document.getElementById("lang-toggle");
function setLang(newLang) {
  lang = newLang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar"
    ? "المديرية الإقليمية لبركان – التربية الوطنية"
    : "Direction Provinciale de Berkane – Éducation";

  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });

  // Le bouton affiche toujours l'autre langue
  if (lang === "ar") {
    langBtn.textContent = "FR"; langBtn.lang = "fr"; langBtn.setAttribute("aria-label", "Passer en français");
  } else {
    langBtn.textContent = "عربي"; langBtn.lang = "ar"; langBtn.setAttribute("aria-label", "التبديل إلى العربية");
  }

  counters.forEach(c => { if (c.dataset.done) c.textContent = fmt(+c.dataset.target); });
  if (formState) msg.textContent = t(formState);
  renderNews();
  renderTicker();
  renderSchools();
  try { localStorage.setItem("lang", lang); } catch (e) { /* stockage indisponible */ }
}
langBtn.addEventListener("click", () => setLang(lang === "ar" ? "fr" : "ar"));

// Langue initiale : ?lang=ar dans l'adresse, sinon choix mémorisé, sinon français
let saved = new URLSearchParams(location.search).get("lang");
if (!saved) {
  try { saved = localStorage.getItem("lang"); } catch (e) { /* stockage indisponible */ }
}
setLang(saved === "ar" ? "ar" : "fr");

// =====================================================================
//  Bouton retour en haut & année
// =====================================================================
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 500));
document.getElementById("year").textContent = new Date().getFullYear();
