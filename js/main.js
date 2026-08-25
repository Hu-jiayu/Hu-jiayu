const lines = [
  'build --focus="体验与可维护性"',
  "prefer components over copy-paste",
  "ship interfaces people can finish using",
];

const typed = document.getElementById("typed-line");
const year = document.getElementById("year");
const toggle = document.querySelector(".theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const spotlight = document.querySelector(".spotlight");
const skills = document.querySelector(".skill-grid");

year.textContent = String(new Date().getFullYear());

function typeLine(text, index = 0) {
  if (!typed) return Promise.resolve();
  typed.textContent = "";
  return new Promise((resolve) => {
    const tick = () => {
      typed.textContent = text.slice(0, index);
      if (index < text.length) {
        index += 1;
        window.setTimeout(tick, 42);
      } else {
        resolve();
      }
    };
    tick();
  });
}

async function loopTyping() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typed.textContent = lines[0];
    return;
  }
  let i = 0;
  while (true) {
    await typeLine(lines[i % lines.length]);
    await new Promise((r) => window.setTimeout(r, 1600));
    i += 1;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  toggle.textContent = theme === "light" ? "深色模式" : "浅色模式";
}

const saved = localStorage.getItem("theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
applyTheme(saved || (prefersLight ? "light" : "dark"));

toggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

navToggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.querySelector(".sr-only").textContent = open ? "关闭导航" : "打开导航";
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("pointermove", (event) => {
  if (!spotlight) return;
  spotlight.style.setProperty("--x", `${event.clientX}px`);
  spotlight.style.setProperty("--y", `${event.clientY}px`);
});

if (skills && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skills.classList.add("is-visible");
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  observer.observe(skills);
} else if (skills) {
  skills.classList.add("is-visible");
}

loopTyping();
