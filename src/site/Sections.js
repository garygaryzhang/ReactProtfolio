import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMail, FiLinkedin, FiGithub } from "react-icons/fi";
import ActivityCalendar, {
  Skeleton as CalendarSkeleton,
} from "react-activity-calendar";
import {
  metrics,
  work,
  experience,
  education,
  stack,
  archive,
  profile,
} from "../content";
import { useCountUp, useLocalTime } from "./hooks";

export function Section({ id, index, label, title, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container">
        <div className="section__head reveal">
          <span className="section__label">
            <span className="section__index">{index}</span>
            {label}
          </span>
          {title && <h2 className="section__title">{title}</h2>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Metric({ value, label }) {
  const ref = useRef(null);
  const text = useCountUp(value, ref);
  return (
    <div className="metric" ref={ref}>
      <dt className="metric__value">
        <span aria-hidden="true">{text}</span>
        <span className="sr-only">{value}</span>
      </dt>
      <dd className="metric__label">{label}</dd>
    </div>
  );
}

export function Metrics() {
  return (
    <div className="container">
      <dl className="metrics reveal">
        {metrics.map((m) => (
          <Metric key={m.label} value={m.value} label={m.label} />
        ))}
      </dl>
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function McpDiagram() {
  return (
    <div className="mcp" aria-hidden="true">
      <div className="mcp__row">
        <span className="node">Internal AI agent</span>
        <span className="node">Cursor</span>
        <span className="node">Claude Code</span>
      </div>
      <div className="mcp__wire" />
      <div className="mcp__hub">MCP server</div>
      <div className="mcp__wire" />
      <div className="mcp__row">
        <span className="node node--data">Portfolios</span>
        <span className="node node--data">Allocations</span>
        <span className="node node--data">Fees</span>
      </div>
    </div>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="What I'm building now"
    >
      <div className="bento">
        {work.map((w, i) => (
          <article
            key={w.id}
            className={`card reveal card--${w.id} ${w.size === "wide" ? "card--wide" : ""}`}
            style={{ "--d": `${(i % 3) * 70}ms` }}
          >
            <span className="card__kicker">{w.kicker}</span>
            <h3 className="card__title">{w.title}</h3>
            {w.stat && (
              <div className="card__stat">
                <span>{w.stat}</span>
                <small>{w.statLabel}</small>
              </div>
            )}
            <p className="card__body">{w.body}</p>
            {w.id === "mcp" && <McpDiagram />}
            {w.flow && (
              <ol className="flow" aria-label="Workflow steps">
                {w.flow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            {w.id === "map" && (
              <div className="alloc" aria-hidden="true">
                <div className="alloc__inputs">
                  <span>Client goals</span>
                  <span>Risk tolerance</span>
                </div>
                <div className="alloc__arrow" />
                <div className="alloc__engine">AB investment models</div>
                <div className="alloc__arrow" />
                <div className="alloc__bar">
                  <span style={{ "--w": "38%" }} />
                  <span style={{ "--w": "27%" }} />
                  <span style={{ "--w": "20%" }} />
                  <span style={{ "--w": "15%" }} />
                </div>
                <div className="alloc__caption">Recommended allocation</div>
              </div>
            )}
            <Tags items={w.tags} />
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="Ten years of shipping"
    >
      <ol className="timeline">
        {experience.map((job) => (
          <li className="job reveal" key={job.company}>
            <div className="job__meta">
              <span className="job__period">{job.period}</span>
              <span className="job__loc">{job.location}</span>
            </div>
            <div className="job__main">
              <h3 className="job__company">{job.company}</h3>
              <p className="job__role">
                {job.role}
                {job.note && <span className="pill">{job.note}</span>}
              </p>
              <ul className="job__points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Tags items={job.tags} />
            </div>
          </li>
        ))}
      </ol>
      <div className="edu reveal">
        <span className="edu__label">Education</span>
        {education.map((e) => (
          <div className="edu__row" key={e.school}>
            <span className="edu__school">{e.school}</span>
            <span className="edu__degree">{e.degree}</span>
            <span className="edu__period">{e.period}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Stack() {
  return (
    <Section id="stack" index="03" label="Stack" title="Tools I reach for">
      <div className="stack">
        {stack.map((g, i) => (
          <div
            className="stack__group reveal"
            key={g.group}
            style={{ "--d": `${(i % 3) * 60}ms` }}
          >
            <span className="stack__name">{g.group}</span>
            <Tags items={g.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

const calendarThemes = {
  dark: {
    level0: "#18181b",
    level1: "#14532d",
    level2: "#15803d",
    level3: "#22c55e",
    level4: "#86efac",
  },
  light: {
    level0: "#ececea",
    level1: "#bbf7d0",
    level2: "#4ade80",
    level3: "#16a34a",
    level4: "#14532d",
  },
};

function useIsNarrow(maxWidth) {
  const query = `(max-width: ${maxWidth}px)`;
  const [narrow, setNarrow] = useState(
    () => !!window.matchMedia && window.matchMedia(query).matches,
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const onChange = () => setNarrow(mq.matches);
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, [query]);
  return narrow;
}

const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4/";

// Loads the last year of public GitHub contributions. Any failure (service down,
// blocked, slow or empty) ends in "error" so the section can show a fallback.
function useContributions(username) {
  const [state, setState] = useState({ status: "loading", days: null });

  useEffect(() => {
    let alive = true;
    if (typeof window.fetch !== "function") {
      setState({ status: "error", days: null });
      return undefined;
    }
    const ctrl = "AbortController" in window ? new AbortController() : null;
    const timer = setTimeout(() => ctrl && ctrl.abort(), 10000);
    window
      .fetch(
        `${CONTRIBUTIONS_API}${username}?y=last`,
        ctrl ? { signal: ctrl.signal } : undefined,
      )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const days = Array.isArray(json && json.contributions)
          ? json.contributions
          : [];
        if (!days.length) throw new Error("No contribution data");
        if (alive) setState({ status: "ready", days });
      })
      .catch(() => {
        if (alive) setState({ status: "error", days: null });
      })
      .finally(() => clearTimeout(timer));
    return () => {
      alive = false;
      clearTimeout(timer);
      if (ctrl) ctrl.abort();
    };
  }, [username]);

  return state;
}

export function Activity({ theme }) {
  const narrow = useIsNarrow(760);
  const scroller = useRef(null);
  const inner = useRef(null);
  const { status, days } = useContributions("garygaryzhang");

  // On small screens the calendar scrolls sideways; start at the most recent weeks.
  useEffect(() => {
    if (!inner.current || !("ResizeObserver" in window)) return undefined;
    const ro = new ResizeObserver(() => {
      const el = scroller.current;
      if (el) el.scrollLeft = el.scrollWidth;
    });
    ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);

  return (
    <Section id="activity" index="04" label="Activity" title="Commit history">
      <div className="reveal">
        {status === "error" ? (
          <div className="activity activity--fallback">
            <p>Commit history couldn't load right now.</p>
            <a
              className="btn btn--small"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> View my activity on GitHub <FiArrowUpRight />
            </a>
          </div>
        ) : (
          <div className="activity" ref={scroller}>
            <div className="activity__inner" ref={inner}>
              {status === "ready" ? (
                <ActivityCalendar
                  data={days}
                  blockSize={narrow ? 11 : 15}
                  blockMargin={4}
                  fontSize={13}
                  theme={calendarThemes[theme]}
                  totalCount={days.reduce((sum, d) => sum + d.count, 0)}
                  labels={{
                    totalCount: "{{count}} contributions in the last year",
                  }}
                />
              ) : (
                <CalendarSkeleton
                  loading
                  blockSize={narrow ? 11 : 15}
                  blockMargin={4}
                  fontSize={13}
                  theme={calendarThemes[theme]}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

export function Archive() {
  return (
    <Section id="archive" index="05" label="Archive" title="Earlier projects">
      <ul className="archive reveal">
        {archive.map((a) => (
          <li key={a.title}>
            <a
              href={a.link}
              target="_blank"
              rel="noreferrer"
              className="archive__row"
            >
              <span className="archive__title">{a.title}</span>
              <span className="archive__detail">{a.detail}</span>
              <span className="archive__stack">{a.stack}</span>
              <FiArrowUpRight className="archive__icon" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Contact() {
  const time = useLocalTime("America/Chicago");
  return (
    <footer id="contact" className="contact">
      <div className="container">
        <div className="contact__card reveal">
          <span className="section__label">
            <span className="section__index">06</span>Contact
          </span>
          <h2 className="contact__title">
            Let's build something <em>worth shipping.</em>
          </h2>
          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <FiMail /> {profile.email}
            </a>
            <a
              className="btn"
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin /> LinkedIn
            </a>
            <a
              className="btn"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> GitHub
            </a>
          </div>
        </div>
        <div className="footer">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="footer__time">
            <span className="live-dot" aria-hidden="true" />
            {time} in Nashville
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
