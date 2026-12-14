const themeSwitch = document.getElementById("theme-switch");
const root = document.documentElement;
function syncThemeButton() {
  themeSwitch.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
}
syncThemeButton();
themeSwitch.hidden = false;
themeSwitch.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  syncThemeButton();
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

// The links still open the originals when the browser cannot display a dialog.
const viewer = document.getElementById("figure-view");
if (viewer?.showModal) {
  const image = viewer.querySelector("img");
  for (const link of document.querySelectorAll(".enlarge")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.getElementById("figure-name").textContent = link.dataset.name;
      document.getElementById("original").href = image.src = link.href;
      image.alt = link.querySelector("img").alt;
      viewer.showModal();
    });
  }
  viewer.querySelector("button").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
