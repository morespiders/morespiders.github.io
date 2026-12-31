// EDIT THIS: your name and projects. Each project is [title, file].
const NAME = "Nathan Spiers";
const MENU = {
  "Creatures": 
  [
    ["bedbugs", "projects/bedbugs/index.html"],
    ["bug zapper", "projects/bug zapper/index.html"],
    ["nerve eater salamander", "projects/nerve eater salamander/index.html"],
    ["empty owl", "projects/empty owl/index.html"],
    ["land of the squids", "projects/land of the squids/index.html"],
    ["white noise", "projects/noisemakers/index.html"],
    ["low water crossing", "projects/low water crossing/index.html"],
    ["the book club", "projects/the book club/index.html"], 
    ["twisted porcelain series", "projects/twisted porcelain/index.html"]
  ],
  "Games":
  [
    ["One Step off the Pier", "projects/one step off the pier/index.html"]
  ],
  "Illustration": 
  [
    ["Cities and Signs: Hypatia", "projects/hypatia/index.html"]
  ],
  "Photography": 
  [
    ["apocalypse photo tours", "projects/apocalypse photo tours/index.html"],
    ["gestalt", "projects/gestalt/index.html"]
  ],
  "Shaders": 
  [
    // ["Water shader", "project-shader.html"], 
    ["Digital Image Shader Projects", "projects/digital image shaders/index.html"],
    ["Spiral Dither", "https://people.tamu.edu/~nspiders/viza654/pr05/index.html"]
  ],
  "Research": 
  [
    ["3DGS for Simulation Performance", "projects/3DGS simulation performance/index.html"]
  ],
  "Tools": 
  [
    ["Spherical Render Export", "projects/sphere render export/index.html"],
    ["bird draw", "projects/bird draw/index.html"],
    ["Doodle Scatter", "projects/doodle scatter/index.html"]
  ]
  
};

const base = new URL(".", document.currentScript.src);
const clean = path => path.replace(/index\.html$/, "");
const isHere = ([, file]) => clean(new URL(file, base).pathname) === clean(location.pathname);
const link = item => {
  const [title, file] = item;
  const extra = file.startsWith("http") ? ' target="_blank" rel="noopener"'
    : isHere(item) ? ' aria-current="page"' : "";
  return `<a href="${new URL(file, base)}"${extra}>${title}</a>`;
};

document.getElementById("sidebar").innerHTML = `
  <a class="name" href="${base}index.html">${NAME}</a>
  <button id="menu-btn" aria-expanded="false">Menu</button>
  <nav id="nav">
    ${Object.entries(MENU).map(([group, items]) => `
      <details${items.some(isHere) ? " open" : ""}>
        <summary>${group}</summary>${items.map(link).join("")}
      </details>`).join("")}
    <button id="theme-btn"></button>
  </nav>`;

const root = document.documentElement;
const themeBtn = document.getElementById("theme-btn");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Use light mode" : "Use dark mode";
  dispatchEvent(new Event("themechange"));
}
setTheme(root.dataset.theme);
themeBtn.onclick = () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
};
const menuBtn = document.getElementById("menu-btn");
menuBtn.onclick = () =>
  menuBtn.setAttribute("aria-expanded", document.getElementById("nav").classList.toggle("open"));

// Play videos only while their card is hovered
document.querySelectorAll("video.hover-play").forEach(video => {
  const card = video.closest(".card");
  card.addEventListener("pointerenter", () => video.play().catch(() => {}));
  card.addEventListener("pointerleave", () => video.pause());
});
