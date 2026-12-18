import React from "react";
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { hero, profile } from "../content";
import { XIcon } from "./Icons";
import portrait from "../Assets/portrait.jpg";
import resumePdf from "../Assets/Resume.pdf";

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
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

          <h1 className="hero__title enter" style={{ "--d": "80ms" }}>
            {hero.headline} <em>{hero.headlineAccent}</em>
          </h1>

          <p className="hero__summary enter" style={{ "--d": "160ms" }}>
            {hero.summary}
          </p>

          <div className="hero__actions enter" style={{ "--d": "240ms" }}>
            <a className="btn btn--primary" href="#work">
              See my work <FiArrowDown />
            </a>
            <a className="btn" href={resumePdf} target="_blank" rel="noreferrer">
              <FiDownload /> Download résumé
            </a>
            <div className="hero__social">
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X">
                <XIcon />
              </a>
            </div>
          </div>
        </div>

        <figure className="portrait enter" style={{ "--d": "200ms" }}>
          <img src={portrait} alt={`Portrait of ${profile.name}`} />
          <figcaption className="portrait__caption">
            <span className="portrait__now">
              <span className="live-dot" aria-hidden="true" />
              Now
            </span>
            {hero.now}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Hero;
