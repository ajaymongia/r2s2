/* Fly a product photo into the bag icon, then bump the icon. */

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function visibleTarget(): HTMLElement | null {
  const all = Array.from(document.querySelectorAll<HTMLElement>("[data-bag-target]"));
  return all.find((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }) ?? null;
}

export function bumpBag() {
  const t = visibleTarget();
  if (!t) return;
  t.classList.remove("bag-bump");
  void t.offsetWidth;
  t.classList.add("bag-bump");
}

/** Returns a promise that resolves when the photo has landed. */
export function flyToBag(from: Element | null | undefined, src: string): Promise<void> {
  return new Promise((done) => {
    const target = visibleTarget();
    if (!from || !target || typeof window === "undefined" || reduced()) { bumpBag(); done(); return; }
    const a = from.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const w = Math.min(a.width, 220);
    const h = Math.min(a.height, w * 1.25);
    const x0 = a.left + a.width / 2 - w / 2;
    const y0 = a.top + a.height / 2 - h / 2;
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    Object.assign(img.style, {
      position: "fixed", left: `${x0}px`, top: `${y0}px`, width: `${w}px`, height: `${h}px`, objectFit: "cover",
      zIndex: "9999", pointerEvents: "none", borderRadius: "6px", boxShadow: "0 18px 40px rgba(28,23,18,.35)", willChange: "transform, opacity",
    });
    document.body.appendChild(img);
    const dx = b.left + b.width / 2 - (x0 + w / 2);
    const dy = b.top + b.height / 2 - (y0 + h / 2);
    const s = 26 / w;
    const anim = img.animate(
      [
        { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1, borderRadius: "6px" },
        { transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 90}px) scale(${0.62}) rotate(-8deg)`, opacity: 1, borderRadius: "30%", offset: 0.4 },
        { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(10deg)`, opacity: 0.7, borderRadius: "50%" },
      ],
      { duration: 820, easing: "cubic-bezier(.55,0,.25,1)" },
    );
    anim.onfinish = () => { img.remove(); bumpBag(); done(); };
  });
}
