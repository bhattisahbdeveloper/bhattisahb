"use client";

import { useEffect, useState } from "react";

/* ========================================================================== */
/* PERSONALIZE YOUR PORTFOLIO HERE                                             */
/* Replace the CAPITALIZED placeholder text below with your own information.  */
/* ========================================================================== */

const portfolio = {
  name: "Husnain",
  initials: "H",
  title: "YOUR PROFESSIONAL TITLE",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  shortIntro:
    "WRITE A SHORT 2-LINE INTRODUCTION ABOUT YOURSELF, YOUR WORK, AND THE VALUE YOU CREATE.",
  aboutHeading: "I turn ideas into useful digital products.",
  aboutLead:
    "WRITE A SHORT INTRODUCTION ABOUT YOUR EDUCATION, EXPERIENCE, AND PROFESSIONAL INTERESTS.",
  aboutDetails:
    "ADD A LITTLE MORE DETAIL ABOUT HOW YOU WORK, WHAT YOU ARE LEARNING, AND WHAT KIND OF OPPORTUNITIES YOU WANT.",
  email: "your-email@example.com",
  github: "https://github.com/YOUR-USERNAME",
  linkedin: "https://linkedin.com/in/YOUR-USERNAME",
  location: "YOUR CITY, COUNTRY",
  focus: "YOUR MAIN SKILL",
  strength: "YOUR STRENGTH",
};

const skills = [
  { name: "SKILL ONE", level: 85, group: "CATEGORY" },
  { name: "SKILL TWO", level: 80, group: "CATEGORY" },
  { name: "SKILL THREE", level: 75, group: "CATEGORY" },
  { name: "SKILL FOUR", level: 70, group: "CATEGORY" },
  { name: "SKILL FIVE", level: 65, group: "CATEGORY" },
  { name: "SKILL SIX", level: 60, group: "CATEGORY" },
];

const projects = [
  {
    number: "01",
    title: "PROJECT ONE",
    description: "WRITE A SHORT DESCRIPTION EXPLAINING THE PROBLEM, SOLUTION, AND MAIN RESULT.",
    tags: ["TECH ONE", "TECH TWO", "TECH THREE"],
    link: "#contact",
    accent: "violet",
  },
  {
    number: "02",
    title: "PROJECT TWO",
    description: "WRITE A SHORT DESCRIPTION EXPLAINING THE PROBLEM, SOLUTION, AND MAIN RESULT.",
    tags: ["TECH ONE", "TECH TWO", "TECH THREE"],
    link: "#contact",
    accent: "cyan",
  },
  {
    number: "03",
    title: "PROJECT THREE",
    description: "WRITE A SHORT DESCRIPTION EXPLAINING THE PROBLEM, SOLUTION, AND MAIN RESULT.",
    tags: ["TECH ONE", "TECH TWO", "TECH THREE"],
    link: "#contact",
    accent: "amber",
  },
  {
    number: "04",
    title: "PROJECT FOUR",
    description: "WRITE A SHORT DESCRIPTION EXPLAINING THE PROBLEM, SOLUTION, AND MAIN RESULT.",
    tags: ["TECH ONE", "TECH TWO", "TECH THREE"],
    link: "#contact",
    accent: "rose",
  },
];

const journey = [
  { year: "YEAR", title: "CURRENT ROLE OR STUDY", detail: "ADD A SHORT DESCRIPTION." },
  { year: "YEAR", title: "DEGREE OR EXPERIENCE", detail: "ADD A SHORT DESCRIPTION." },
  { year: "NEXT", title: "YOUR NEXT GOAL", detail: "ADD A SHORT DESCRIPTION." },
];

/* ========================================================================== */
/* You normally do not need to edit anything below this line.                 */
/* ========================================================================== */

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const timer = window.setTimeout(
      () => setDark(saved ? saved === "dark" : prefersDark),
      0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={`${portfolio.name} home`}>
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-name">{portfolio.name}</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setDark((value) => !value)}
          >
            {dark ? "☀" : "☾"}
          </button>
          <a className="mini-cta" href="#contact">Let&apos;s talk <ArrowIcon /></a>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span /> {portfolio.availability}</div>
          <p className="hello">Hello, I&apos;m</p>
          <h1>{portfolio.name}<br /><em>Portfolio.</em></h1>
          <p className="hero-intro">{portfolio.shortIntro}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">Explore my work <ArrowIcon /></a>
            <a className="text-link" href="#about">More about me <span>↓</span></a>
          </div>
          <div className="social-row" aria-label="Social profiles">
            <a href={portfolio.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${portfolio.email}`}>Email</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Professional profile illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="portrait-card">
            <div className="portrait-glow" />
            <span className="portrait-initials">{portfolio.initials}</span>
            <p>{portfolio.title}</p>
          </div>
          <div className="floating-card card-top">
            <span className="status-dot" />
            <div><strong>{projects.length}+</strong><small>Projects featured</small></div>
          </div>
          <div className="floating-card card-bottom">
            <span className="code-symbol">&lt;/&gt;</span>
            <div><strong>{portfolio.focus}</strong><small>Core focus</small></div>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Specialities">
        <div>
          <span>YOUR SPECIALITY</span><i>✦</i><span>YOUR STRENGTH</span><i>✦</i>
          <span>YOUR TECHNOLOGY</span><i>✦</i><span>PROBLEM SOLVING</span><i>✦</i>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-label"><span>01</span> About me</div>
        <div className="about-grid">
          <h2>{portfolio.aboutHeading}</h2>
          <div className="about-copy">
            <p className="lead">{portfolio.aboutLead}</p>
            <p>{portfolio.aboutDetails}</p>
            <div className="fact-grid">
              <div><small>Focus</small><strong>{portfolio.focus}</strong></div>
              <div><small>Based in</small><strong>{portfolio.location}</strong></div>
              <div><small>Strength</small><strong>{portfolio.strength}</strong></div>
              <div><small>Mindset</small><strong>Always learning</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills section-shell" id="skills">
        <div className="section-label"><span>02</span> Capabilities</div>
        <div className="section-heading-row">
          <h2>Skills I bring to the <em>table.</em></h2>
          <p>Replace these placeholders with the tools and technologies you use confidently.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <div className="skill-top"><span>{skill.group}</span><strong>{skill.level}%</strong></div>
              <h3>{skill.name}</h3>
              <div className="skill-track"><span style={{ width: `${skill.level}%` }} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section-shell" id="projects">
        <div className="section-label"><span>03</span> Selected work</div>
        <div className="section-heading-row">
          <h2>Projects built with <em>purpose.</em></h2>
          <p>Add your best projects, describe the problem each solved, and link to code or a live demo.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className={`project-card ${project.accent}`} href={project.link} key={project.title}>
              <div className="project-visual">
                <span className="project-number">{project.number}</span>
                <div className="app-window">
                  <div className="app-bar"><i /><i /><i /></div>
                  <div className="app-content"><span /><span /><span /><span /></div>
                </div>
              </div>
              <div className="project-info">
                <div className="project-title-row"><h3>{project.title}</h3><span><ArrowIcon /></span></div>
                <p>{project.description}</p>
                <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="journey section-shell" id="journey">
        <div className="section-label"><span>04</span> Journey</div>
        <div className="journey-grid">
          <h2>Learning, building,<br />and getting <em>better.</em></h2>
          <div className="timeline">
            {journey.map((item, index) => (
              <article key={`${item.year}-${index}`}>
                <span>{item.year}</span>
                <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="contact-glow" />
        <div className="section-label light"><span>05</span> Get in touch</div>
        <div className="contact-grid">
          <div>
            <h2>Have an idea?<br /><em>Let&apos;s build it.</em></h2>
            <p>Add your preferred contact message here. Visitors can also reach you at {portfolio.email}.</p>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label>Name<input type="text" name="name" placeholder="Your name" /></label>
            <label>Email<input type="email" name="email" placeholder="you@example.com" /></label>
            <label>Message<textarea name="message" rows={3} placeholder="Tell me about your idea" /></label>
            <button type="submit">Send message <ArrowIcon /></button>
            <small>Connect a form service or database before publishing this form.</small>
          </form>
        </div>
      </section>

      <footer className="footer section-shell">
        <a className="brand" href="#home">
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-name">{portfolio.name}</span>
        </a>
        <p>Designed with care. Built for what comes next.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
