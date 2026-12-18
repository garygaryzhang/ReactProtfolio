import React from "react";
import { FiArrowDown, FiGithub, FiLinkedin } from "react-icons/fi";
import { hero, profile } from "../content";
import { XIcon } from "./Icons";
import portrait from "../Assets/portrait.jpg";

// Each word gets its own span so the headline can rise in word by word.
function words(text, start) {
  return text.split(" ").map((word, i) => (
    <React.Fragment key={i}>
      {i > 0 && " "}
      <span className="word" style={{ "--i": start + i }}>
        {word}
      </span>
    </React.Fragment>
  ));
}

function Hero() {
  const headCount = hero.headline.split(" ").length;
  return (
    <section className="hero" id="top">
      <div className="hero__aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__grid hero__grid--lit" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__badge enter" style={{ "--d": "0ms" }}>
            <img src={portrait} alt="" className="hero__avatar" />
            <span>
              {hero.eyebrow}
              <span className="dot-sep">·</span>
              {profile.location}
            </span>
          </div>

          <h1 className="hero__title">
            {words(hero.headline, 0)}{" "}
            <em>{words(hero.headlineAccent, headCount)}</em>
          </h1>

          <p className="hero__summary enter" style={{ "--d": "520ms" }}>
            {hero.summary}
          </p>

          <div className="hero__actions enter" style={{ "--d": "620ms" }}>
            <a className="btn btn--primary" href="#work">
              See my work <FiArrowDown />
            </a>
            <a
              className="btn"
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin /> View LinkedIn
            </a>
            <div className="hero__social">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href={profile.links.x}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <XIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="portrait-frame enter" style={{ "--d": "300ms" }}>
          <div className="portrait">
            <img src={portrait} alt={`Portrait of ${profile.name}`} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
