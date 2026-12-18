import { useEffect, useLayoutEffect, useState } from "react";

// Fades elements with the `reveal` class in as they scroll into view.
export function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch (e) {
    // Storage can be unavailable (private mode, blocked cookies).
  }
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }
  return "dark";
}

// Swap the tab icon (both the SVG and the .ico backup) to match the theme.
// Replacing each <link>, rather than only changing its href, makes browsers
// pick up the new icon right away.
function setFavicon(theme) {
  const name = theme === "dark" ? "favicon-dark." : "favicon.";
  document.querySelectorAll('link[rel="icon"]').forEach((icon) => {
    const current = icon.getAttribute("href");
    const href = current.replace(/favicon(-dark)?\./, name);
    if (href === current) return;
    const next = icon.cloneNode();
    next.setAttribute("href", href);
    icon.replaceWith(next);
  });
}

// Dark by default, follows the visitor's system setting, remembers their toggle.
export function useTheme() {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute("content", theme === "dark" ? "#0b0b0c" : "#fafaf9");
    setFavicon(theme);
  }, [theme]);

  const toggle = () => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("theme", next);
      } catch (e) {
        // Ignore: the toggle still works for this visit.
      }
      return next;
    });
  };

  return [theme, toggle];
}

// Current time in Nashville, refreshed every 30 seconds.
export function useLocalTime(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone,
      timeZoneName: "short",
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return time;
}

function prefersReducedMotion() {
  return Boolean(
    window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
}

// Cursor effects for mouse and trackpad users: a spotlight that follows the
// pointer across the hero and the cards, and a slight 3D tilt on the cards.
export function usePointerEffects() {
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }
    const tilt = !prefersReducedMotion();
    const nodes = document.querySelectorAll(".hero, .card");
    const cleanups = [];
    nodes.forEach((node) => {
      const isCard = node.classList.contains("card");
      let frame = 0;
      const onMove = (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = node.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          node.style.setProperty("--mx", `${x}px`);
          node.style.setProperty("--my", `${y}px`);
          if (isCard && tilt) {
            node.style.setProperty("--rx", `${(0.5 - y / r.height) * 5}deg`);
            node.style.setProperty("--ry", `${(x / r.width - 0.5) * 5}deg`);
          }
        });
      };
      const onLeave = () => {
        cancelAnimationFrame(frame);
        node.style.setProperty("--rx", "0deg");
        node.style.setProperty("--ry", "0deg");
      };
      node.addEventListener("pointermove", onMove);
      node.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        node.removeEventListener("pointermove", onMove);
        node.removeEventListener("pointerleave", onLeave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
}

// Counts a metric like "$165B" or "20%+" up from zero the first time it
// scrolls into view. Shows the final value straight away when motion is off.
export function useCountUp(value, ref) {
  const match = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const [text, setText] = useState(value);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!match || !node || !("IntersectionObserver" in window)) return undefined;
    if (prefersReducedMotion()) return undefined;
    const [, prefix, num, suffix] = match;
    const target = parseFloat(num);
    const decimals = (num.split(".")[1] || "").length;
    let frame = 0;
    setText(`${prefix}${(0).toFixed(decimals)}${suffix}`);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setText(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return text;
}
