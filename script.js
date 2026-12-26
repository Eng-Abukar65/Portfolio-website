const $ = id => document.getElementById(id);
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const PAGE = 24;
let category = "", limit = PAGE, list = [], at = 0;

// Daawadaha sawirka weyn
function open(items, i) {
  list = items; show(i);
  $("box").showModal();
}
function show(i) {
  at = (i + list.length) % list.length;
  $("boxImg").src = list[at].src;
  $("boxImg").alt = $("boxCap").textContent = list[at].t;
  $("prev").hidden = $("next").hidden = list.length < 2;
}
$("prev").onclick = () => show(at - 1);
$("next").onclick = () => show(at + 1);
$("close").onclick = () => $("box").close();
$("box").onclick = e => { if (e.target === $("box")) $("box").close(); };
$("box").onkeydown = e => {
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "ArrowRight") show(at + 1);
};

// Shaqooyinka
function draw() {
  const items = DESIGNS.filter(d => !category || d.f === category);
  $("gallery").replaceChildren(...items.slice(0, limit).map((d, i) => {
    const b = el("button");
    b.append(el("img", { src: d.src, alt: "", loading: "lazy", width: d.w, height: d.h }), el("span", { textContent: d.t }));
    b.onclick = () => open(items, i);
    return b;
  }));
  $("more").hidden = limit >= items.length;
}
[["", "All"], ...CATEGORIES].forEach(([key, label]) => {
  const n = DESIGNS.filter(d => !key || d.f === key).length;
  const b = el("button", { textContent: `${label} (${n})` });
  b.setAttribute("aria-pressed", !key);
  b.onclick = () => {
    category = key; limit = PAGE;
    for (const o of $("filters").children) o.setAttribute("aria-pressed", o === b);
    draw();
  };
  $("filters").append(b);
});
$("more").onclick = () => { limit += PAGE; draw(); };
draw();

const experienceCards = document.querySelectorAll(".experience-card");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  experienceCards.forEach((card, i) => {
    card.classList.add("reveal");
    card.style.setProperty("--reveal-delay", `${i * 100}ms`);
    observer.observe(card);
  });
}

// Sawirrada bogga hore
["Astaanta Wareegsan Dhadhan", "Boodh Burger Macaan", "Ramadaan Mubarak Cagaar", "Koobka Kafeega Cad Asal Coffee"]
  .forEach(name => {
    const d = DESIGNS.find(x => x.t === name);
    if (d) $("showcase").append(el("img", { src: d.src, alt: "" }));
  });

// Shahaadooyinka
CERTIFICATES.forEach(c => {
  const card = el("article");
  let pic;
  if (c.image) {
    pic = el("button", { className: "cert", ariaLabel: c.title });
    pic.append(el("img", { src: c.image, alt: c.title }));
    pic.onclick = () => open([{ src: c.image, t: c.title }], 0);
  } else {
    pic = el("div", { className: "cert", textContent: "Certificate image coming soon" });
  }
  if (c.image) {
    card.className = "click";
    card.onclick = e => { if (!pic.contains(e.target)) pic.click(); };
  }
  card.append(pic, el("h3", { textContent: c.title }), el("p", { textContent: c.detail }));
  $("certList").append(card);
});

// Menu-ga telefoonka
const setMenu = on => {
  $("nav").classList.toggle("open", on);
  $("menu").setAttribute("aria-expanded", on);
};
$("menu").onclick = () => setMenu(!$("nav").classList.contains("open"));
$("nav").onclick = e => { if (e.target.closest("a")) setMenu(false); };

// Sawirkaaga iyo xiriirka
if (PROFILE.photo) $("avatar").replaceChildren(el("img", { src: PROFILE.photo, alt: "Abukar Hassan Omar" }));
[["Email", PROFILE.email, v => "mailto:" + v],
 ["WhatsApp", PROFILE.whatsapp, v => "https://wa.me/" + v.replace(/\D/g, "")],
 ["LinkedIn", PROFILE.linkedin, v => v, "Abukar Hassan Omar"],
 ["TikTok", PROFILE.tiktok, v => v, "@eng_abukar"]].forEach(([label, value, link, text = value]) => {
  const li = el("li");
  li.append(el("b", { textContent: label }),
    value ? el("a", { href: link(value), textContent: text, target: "_blank", rel: "noopener" })
          : el("em", { textContent: "Not added yet" }));
  $("contactList").append(li);
});
$("year").textContent = new Date().getFullYear();

// Light Mode iyo Dark Mode
const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
const paintTheme = () => {
  $("theme").textContent = isDark() ? "☀️" : "🌙";
  $("theme").ariaLabel = $("theme").title = isDark() ? "Switch to light mode" : "Switch to dark mode";
};
$("theme").onclick = () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  paintTheme();
};
systemDark.addEventListener("change", paintTheme);
paintTheme();
