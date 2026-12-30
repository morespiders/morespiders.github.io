// EDIT THIS: your name and projects. Each project is [title, file].
const NAME = "Nathan Spiers";
const MENU = {
  "Shaders": [["Water shader", "project-shader.html"], ["Spiral Dither", "https://people.tamu.edu/~nspiders/viza654/pr05/index.html"]],
  "Tools": [["Asset export tool", "project-tool.html"]],
  "Rigging": [["Creature rig", "project-rig.html"]]
};

const here = location.pathname.split("/").pop() || "index.html";
const link = ([title, file]) =>
  `<a href="${file}"${file === here ? ' aria-current="page"' : ""}>${title}</a>`;

document.getElementById("sidebar").innerHTML = `
  <a class="name" href="index.html">${NAME}</a>
  <button id="menu-btn" aria-expanded="false">Menu</button>
  <nav id="nav">
    ${Object.entries(MENU).map(([group, items]) => `
      <details${items.some(i => i[1] === here) ? " open" : ""}>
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
