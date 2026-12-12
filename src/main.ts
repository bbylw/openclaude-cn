import "./style.css";

function copyText(btn: HTMLElement, text: string): void {
  void navigator.clipboard.writeText(text).then(() => {
    const label = btn.querySelector(".copy-label");
    if (!label) return;
    const original = label.textContent;
    btn.classList.add("copied");
    label.textContent = "已复制 ✓";
    setTimeout(() => {
      btn.classList.remove("copied");
      label.textContent = original;
    }, 1600);
  });
}

declare global {
  interface Window {
    copyText: typeof copyText;
  }
}

window.copyText = copyText;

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
