// ===== Données d'exemple =====
const NEWS = [
  { cat: "examens", tag: "Examens", date: "05/12/2026", icon: "📚", bg: "#e6f2ec",
    title: "Calendrier des examens normalisés 2026‑2027",
    text: "Publication du calendrier des examens du baccalauréat et du certificat d'études primaires." },
  { cat: "activites", tag: "Activités", date: "28/11/2026", icon: "⚽", bg: "#fdf1d6",
    title: "Cross provincial du sport scolaire",
    text: "Plus de 600 élèves ont participé au cross provincial organisé à Berkane." },
  { cat: "annonces", tag: "Annonces", date: "20/11/2026", icon: "📢", bg: "#fbe3e4",
    title: "Campagne de lutte contre l'abandon scolaire",
    text: "Lancement de la campagne provinciale « Tous à l'école » dans les communes rurales." },
  { cat: "activites", tag: "Activités", date: "14/11/2026", icon: "🔬", bg: "#e3eefb",
    title: "Olympiades provinciales des sciences",
    text: "Les lauréats représenteront la province lors de la phase régionale à Oujda." },
  { cat: "annonces", tag: "Annonces", date: "08/11/2026", icon: "🧒", bg: "#efe6fb",
    title: "Extension du préscolaire",
    text: "Ouverture de nouvelles classes de préscolaire dans plusieurs écoles de la province." },
  { cat: "examens", tag: "Examens", date: "01/11/2026", icon: "📝", bg: "#e6f2ec",
    title: "Inscription aux examens libres",
    text: "Les candidats libres peuvent déposer leur dossier jusqu'à la date limite annoncée." },
];

const SCHOOLS = [
  { nom: "École Al Massira", cycle: "Primaire", commune: "Berkane" },
  { nom: "École Ibn Khaldoun", cycle: "Primaire", commune: "Saïdia" },
  { nom: "École Al Amal", cycle: "Primaire", commune: "Ahfir" },
  { nom: "École Annour", cycle: "Primaire", commune: "Aklim" },
  { nom: "Collège Al Farabi", cycle: "Collège", commune: "Berkane" },
  { nom: "Collège Ibn Rochd", cycle: "Collège", commune: "Ahfir" },
  { nom: "Collège Al Andalous", cycle: "Collège", commune: "Ain Reggada" },
  { nom: "Lycée Abdelkrim Al Khattabi", cycle: "Lycée", commune: "Berkane" },
  { nom: "Lycée Ibn Sina", cycle: "Lycée", commune: "Saïdia" },
  { nom: "Lycée Al Kindi", cycle: "Lycée", commune: "Aklim" },
];

// ===== Menu mobile =====
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// ===== Actualités =====
const newsEl = document.getElementById("news");
function renderNews(filter = "all") {
  newsEl.innerHTML = NEWS
    .filter(n => filter === "all" || n.cat === filter)
    .map(n => `
      <article class="card">
        <div class="card-img" style="background:${n.bg}">${n.icon}</div>
        <div class="card-body">
          <div class="card-meta"><span class="tag">${n.tag}</span><span>${n.date}</span></div>
          <h3>${n.title}</h3>
          <p>${n.text}</p>
          <a href="#actualites">Lire la suite →</a>
        </div>
      </article>`).join("");
}
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderNews(btn.dataset.filter);
  });
});
renderNews();

// ===== Fil d'actualité défilant =====
const ticker = document.querySelector(".ticker");
const track = document.getElementById("ticker-track");
const pauseBtn = document.getElementById("ticker-pause");
const items = NEWS.map(n =>
  `<a href="#actualites"><span class="t-date">${n.date}</span>${n.title}</a>`
).join('<span class="t-sep" aria-hidden="true">◆</span>');
// Contenu dupliqué pour une boucle continue sans saut
track.innerHTML = `<div>${items}<span class="t-sep" aria-hidden="true">◆</span></div>`
                + `<div aria-hidden="true">${items}<span class="t-sep">◆</span></div>`;
track.style.gap = "0";
// Vitesse constante quelle que soit la longueur du texte (~60 px/s)
requestAnimationFrame(() => {
  track.style.setProperty("--ticker-duration", `${track.scrollWidth / 2 / 60}s`);
});
pauseBtn.addEventListener("click", () => {
  const paused = ticker.classList.toggle("paused");
  pauseBtn.textContent = paused ? "▶" : "⏸";
  pauseBtn.setAttribute("aria-pressed", paused);
  pauseBtn.setAttribute("aria-label", paused ? "Reprendre le fil d'actualité" : "Mettre en pause le fil d'actualité");
});

// ===== Annuaire =====
const search = document.getElementById("search");
const cycle = document.getElementById("cycle");
const commune = document.getElementById("commune");
const tbody = document.getElementById("schools");
function renderSchools() {
  const q = search.value.trim().toLowerCase();
  const rows = SCHOOLS.filter(s =>
    s.nom.toLowerCase().includes(q) &&
    (!cycle.value || s.cycle === cycle.value) &&
    (!commune.value || s.commune === commune.value));
  tbody.innerHTML = rows.length
    ? rows.map(s => `<tr><td>${s.nom}</td><td>${s.cycle}</td><td>${s.commune}</td></tr>`).join("")
    : `<tr><td colspan="3" class="empty">Aucun établissement trouvé.</td></tr>`;
}
[search, cycle, commune].forEach(el => el.addEventListener("input", renderSchools));
renderSchools();

// ===== Compteurs animés =====
const counters = document.querySelectorAll(".num");
const animate = el => {
  const target = +el.dataset.target;
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / 1500, 1);
    el.textContent = Math.floor(target * p).toLocaleString("fr-FR");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
}, { threshold: .5 });
counters.forEach(c => io.observe(c));

// ===== Formulaire de contact (démo, sans envoi réel) =====
const form = document.getElementById("contact-form");
const msg = form.querySelector(".form-msg");
form.addEventListener("submit", e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    msg.textContent = "Veuillez remplir correctement tous les champs.";
    msg.className = "form-msg err";
    return;
  }
  msg.textContent = "Merci ! Votre message a bien été envoyé (démonstration).";
  msg.className = "form-msg ok";
  form.reset();
});

// ===== Bouton retour en haut & année =====
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 500));
document.getElementById("year").textContent = new Date().getFullYear();
