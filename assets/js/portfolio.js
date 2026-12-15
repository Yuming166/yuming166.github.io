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

// Keep all figures accessible when the selector cannot run.
for (const plots of document.querySelectorAll(".plots")) {
  const picker = plots.querySelector(".plot-picker");
  const buttons = picker.querySelectorAll("button");
  function selectPlot(selected) {
    for (const button of buttons) {
      const active = button === selected;
      button.setAttribute("aria-pressed", String(active));
      document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
    }
  }
  for (const button of buttons) {
    button.addEventListener("click", () => selectPlot(button));
  }
  selectPlot(buttons[0]);
  picker.hidden = false;
}

// The links still open the originals when the browser cannot display a dialog.
const viewer = document.getElementById("figure-view");
if (viewer?.showModal) {
  const image = viewer.querySelector("img");
  for (const link of document.querySelectorAll(".enlarge, .plot-view")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.getElementById("figure-name").textContent = link.dataset.name;
      document.getElementById("original").href = image.src = link.href;
      image.alt = link.dataset.alt || link.querySelector("img").alt;
      viewer.showModal();
    });
  }
  viewer.querySelector("button").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}

// Native anchors handle navigation and browser history. Only track the visible section here.
const sections = [...document.querySelectorAll("main > .home-section")];
if (sections.length) {
  const header = document.querySelector(".mast");
  const navigation = [...header.querySelectorAll("nav a")];
  let current;
  let pending = false;

  function highlight() {
    pending = false;
    const boundary = header.getBoundingClientRect().bottom + 36;
    const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let active = sections[0];
    for (const section of sections) {
      if (atBottom || section.getBoundingClientRect().top <= boundary) active = section;
    }
    if (current === active) return;
    current = active;
    for (const link of navigation) {
      if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function scheduleHighlight() {
    if (!pending) window.requestAnimationFrame(highlight);
    pending = true;
  }

  window.addEventListener("scroll", scheduleHighlight, {passive: true});
  window.addEventListener("pageshow", scheduleHighlight);
  window.addEventListener("resize", scheduleHighlight);
  new ResizeObserver(scheduleHighlight).observe(document.querySelector("main"));
  highlight();
}
