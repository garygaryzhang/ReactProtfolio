import React from "react";
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./site.css";
import Nav from "./site/Nav";
import Hero from "./site/Hero";
import { Metrics, Work, Experience, Stack, Activity, Archive, Contact } from "./site/Sections";
import { useReveal, useTheme } from "./site/hooks";

function App() {
  const [theme, toggleTheme] = useTheme();
  useReveal();

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Metrics />
        <Work />
        <Experience />
        <Stack />
        <Activity theme={theme} />
        <Archive />
      </main>
      <Contact />
    </>
  );
}

export default App;
