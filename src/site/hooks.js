import { useEffect, useState } from "react";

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
