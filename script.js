const root = document.documentElement;
const revealItems = document.querySelectorAll(".reveal");
const magneticItems = document.querySelectorAll(".magnetic");
const scrollButtons = document.querySelectorAll("[data-scroll]");
const petalField = document.getElementById("petalField");
const flowerShower = document.getElementById("flowerShower");
const timelineSection = document.getElementById("timeline");
const timelineProgress = document.getElementById("timelineProgress");
const rsvpDrawer = document.getElementById("rsvpDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerTriggers = [
  document.getElementById("rsvpButtonBottom"),
].filter(Boolean);
const drawerClose = document.getElementById("drawerClose");
const gateIntro = document.getElementById("gateIntro");
const gateKnob = document.getElementById("gateKnob");

document.body.classList.add("intro-active");

for (let index = 0; index < 16; index += 1) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.setProperty("--size", `${Math.random() * 14 + 8}px`);
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.top = `${Math.random() * 100}%`;
  petal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 80}px`);
  petal.style.setProperty("--drift-y", `${Math.random() * 140 + 40}px`);
  petal.style.setProperty("--duration", `${Math.random() * 5 + 6}s`);
  petal.style.setProperty("--delay", `${Math.random() * -10}s`);
  petal.style.setProperty("--rotate", `${Math.random() * 180}deg`);
  petalField?.appendChild(petal);
}

const introPalette = [
  ["#f7d6d7", "#efb8b6"],
  ["#f4d9c8", "#e8b08f"],
  ["#fff1ea", "#f4d9c8"],
  ["#d8e4cc", "#b8c7aa"],
];

for (let index = 0; index < 56; index += 1) {
  const introPetal = document.createElement("span");
  const colors = introPalette[index % introPalette.length];
  introPetal.className = "intro-petal";
  introPetal.style.setProperty("--left", `${Math.random() * 100}%`);
  introPetal.style.setProperty("--size", `${Math.random() * 14 + 10}px`);
  introPetal.style.setProperty("--rotate", `${Math.random() * 320}deg`);
  introPetal.style.setProperty("--duration", `${Math.random() * 3.5 + 3.4}s`);
  introPetal.style.setProperty("--delay", `${Math.random() * -3.5}s`);
  introPetal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 220}px`);
  introPetal.style.setProperty("--petal-a", colors[0]);
  introPetal.style.setProperty("--petal-b", colors[1]);
  flowerShower?.appendChild(introPetal);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -60px 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

const updateScrollEffects = () => {
  const heroHeight = Math.max(window.innerHeight, 1);
  const heroProgress = Math.min(window.scrollY / heroHeight, 1);
  root.style.setProperty("--hero-progress", heroProgress.toFixed(3));

  if (timelineSection && timelineProgress) {
    const rect = timelineSection.getBoundingClientRect();
    const viewport = window.innerHeight;
    const visible = Math.min(Math.max((viewport - rect.top) / (rect.height + viewport * 0.25), 0), 1);
    timelineProgress.style.height = `${visible * 100}%`;
  }
};

updateScrollEffects();
window.addEventListener("scroll", updateScrollEffects, { passive: true });
window.addEventListener("resize", updateScrollEffects);

window.addEventListener("mousemove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 2;
  const y = (event.clientY / window.innerHeight - 0.5) * 2;
  root.style.setProperty("--pointer-x", x.toFixed(3));
  root.style.setProperty("--pointer-y", y.toFixed(3));
});

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scroll);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

magneticItems.forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    const bounds = element.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});

const openDrawer = () => {
  rsvpDrawer?.classList.add("is-open");
  rsvpDrawer?.setAttribute("aria-hidden", "false");
  if (drawerBackdrop) {
    drawerBackdrop.hidden = false;
  }
  document.body.classList.add("drawer-open");
};

const closeDrawer = () => {
  rsvpDrawer?.classList.remove("is-open");
  rsvpDrawer?.setAttribute("aria-hidden", "true");
  if (drawerBackdrop) {
    drawerBackdrop.hidden = true;
  }
  document.body.classList.remove("drawer-open");
};

drawerTriggers.forEach((trigger) => trigger.addEventListener("click", openDrawer));
drawerClose?.addEventListener("click", closeDrawer);
drawerBackdrop?.addEventListener("click", closeDrawer);

let introDone = false;

const finishIntro = () => {
  if (introDone) {
    return;
  }

  introDone = true;
  document.body.classList.add("intro-opening");
  gateKnob?.setAttribute("disabled", "true");

  window.setTimeout(() => {
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-complete");
    gateIntro?.setAttribute("aria-hidden", "true");
  }, 1100);
};

gateKnob?.addEventListener("click", finishIntro);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});
