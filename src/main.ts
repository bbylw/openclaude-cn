import "./style.css";

/* ---------- copy buttons: event delegation, robust clipboard ---------- */
function copyWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

function markCopied(btn: HTMLElement): void {
  const label = btn.querySelector(".copy-label");
  if (!label) return;
  const original = label.textContent;
  btn.classList.add("copied");
  label.textContent = "已复制 ✓";
  btn.setAttribute("aria-label", "已复制");
  setTimeout(() => {
    btn.classList.remove("copied");
    label.textContent = original;
    btn.setAttribute("aria-label", "复制代码");
  }, 1600);
}

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const btn = target.closest<HTMLElement>("[data-copy], .copy-btn");
  if (!btn) return;
  const text =
    btn.dataset.copy ?? btn.closest(".code-window")?.querySelector("pre")?.textContent ?? "";
  void copyWithFallback(text.trim()).then((ok) => {
    if (ok) markCopied(btn);
  });
});

/* ---------- mobile menu ---------- */
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const iconOpen = document.getElementById("menu-icon-open");
const iconClose = document.getElementById("menu-icon-close");

function setMenu(open: boolean): void {
  if (!menuBtn || !mobileMenu) return;
  mobileMenu.classList.toggle("hidden", !open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  iconOpen?.classList.toggle("hidden", open);
  iconClose?.classList.toggle("hidden", !open);
}

menuBtn?.addEventListener("click", () => {
  setMenu(mobileMenu?.classList.contains("hidden") ?? false);
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 900) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- header elevation on scroll ---------- */
const header = document.getElementById("site-header");
const onScroll = (): void => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- active nav link ---------- */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-link"));
const sections = navLinks
  .map((link) => document.querySelector<HTMLElement>(link.getAttribute("href") ?? ""))
  .filter((el): el is HTMLElement => Boolean(el));

if (sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((section) => spy.observe(section));
}
