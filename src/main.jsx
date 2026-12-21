import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const projects = [
  {
    title: "T-shirt Shopping System",
    description: "A PHP-based shopping experience with product browsing and an order workflow.",
    image: assetUrl("img/PROJECT 1.png"),
    href: assetUrl("T-shirt Shopping System.pdf"),
    action: "View details",
  },
  {
    title: "Student Performance Evaluation",
    description: "A structured system for recording, evaluating and reviewing student performance.",
    image: assetUrl("img/PROJECT 3.png"),
    href: assetUrl("Student Performance Evaluation System.pdf"),
    action: "View details",
  },
  {
    title: "Personal Portfolio",
    description: "A responsive portfolio designed to present skills, projects and contact information clearly.",
    image: assetUrl("img/PROJECT 2.png"),
    href: assetUrl("profile.html"),
    action: "View project",
  },
  {
    title: "7th Semester Internship Report",
    description: "Frontend development internship report covering React, responsive UI, project work and professional learning at Stratigo Collectives.",
    image: assetUrl("img/Internship Report.png"),
    href: assetUrl("Sujal Chhetri Karki Internship Report.pdf"),
    action: "View report",
  },
  {
    title: "Rohit Powder Coat & Chemicals",
    description: "A professional landing page for an industrial powder coating and chemical company.",
    image: assetUrl("img/Rohit.png"),
    href: "https://rpcc.com.np/",
    action: "Visit website",
  },
];

const skills = [
  ["HTML & CSS", 95],
  ["JavaScript", 65],
  ["PHP", 75],
  ["CMS", 85],
  ["GitHub", 75],
  ["Python", 75],
];

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z"/>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.36 6.8-1.62 6.8-7A5.4 5.4 0 0 0 19.35 3.8 5.1 5.1 0 0 0 19.2 0S18.06-.34 15 1.48a13.4 13.4 0 0 0-7 0C4.94-.34 3.8 0 3.8 0a5.1 5.1 0 0 0-.15 3.8A5.4 5.4 0 0 0 2.2 7.5c0 5.37 3.5 6.64 6.8 7A4.8 4.8 0 0 0 8 18v4"/><path d="M8 19c-3 .92-3-1.5-4-2"/></>,
    linkedin: <><rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="5" r="2"/><path d="M11 21V9h4v2c1-1.5 5-1.5 5 3v7h-4v-6c0-2-5-2-5 0v6"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/></>,
    facebook: <path d="M14 8h3V4h-3c-3.31 0-6 2.69-6 6v2H5v4h3v6h4v-6h3l1-4h-4v-2c0-1.1.9-2 2-2z"/>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Header({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Work", "Contact"];

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="header">
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>SCK<span>.</span></a>
        <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" type="button" onClick={() => setDark(!dark)} aria-label="Toggle color theme">
            <Icon name={dark ? "sun" : "moon"} />
          </button>
          <button className={open ? "menu-button active" : "menu-button"} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            <span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", dark ? "#111827" : "#ffffff");
  }, [dark]);

  const sendMessage = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const text = `Hello Sujal, my name is ${name}.%0AEmail: ${email}%0A%0A${message}`;
    setNotice("Opening WhatsApp...");
    window.open(`https://wa.me/9779845808198?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Header dark={dark} setDark={setDark} />
      <main>
        <section className="hero" id="home">
          <div className="hero-grid page-shell">
            <div className="hero-copy">
              <p className="eyebrow"><span></span> Available for opportunities</p>
              <h1>Sujal Chhetri<br /><em>Karki</em></h1>
              <p className="intro">IT enthusiast focused on creating clear, useful and accessible web experiences.</p>
              <div className="hero-actions">
                <a className="button primary" href="#contact">Get in touch <Icon name="arrow" /></a>
                <a className="button secondary" href={assetUrl("Sujal_Chhetri_Karki_CV.pdf")} download="Sujal_Chhetri_Karki_CV.pdf">Download CV <Icon name="download" /></a>
              </div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-frame">
                <img src={assetUrl("img/Screenshot_2025-03-20_160318-removebg-preview.png")} alt="Sujal Chhetri Karki" />
              </div>
              <div className="status-card">
                <span className="status-dot"></span>
                <div><small>Current status</small><strong>Open to work</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="page-shell">
            <div className="section-heading">
              <p className="section-label">01 / About</p>
              <h2>A practical approach to<br />building on the web.</h2>
            </div>
            <div className="about-grid">
              <p className="about-lead">I am an IT beginner ready to contribute, learn and grow in a professional development team.</p>
              <div className="about-copy">
                <p>I enjoy turning ideas into clean, responsive interfaces and solving practical problems through technology. My experience includes HTML, CSS, JavaScript, React, PHP and basic content management workflows.</p>
                <div className="about-facts">
                  <div><strong>4+</strong><span>Projects completed</span></div>
                  <div><strong>2+</strong><span>Years learning</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="page-shell">
            <div className="section-heading">
              <p className="section-label">02 / Skills</p>
              <h2>Tools and capabilities.</h2>
            </div>
            <div className="skills-grid">
              <div className="skill-summary">
                <h3>Technical</h3>
                <p>Focused on responsive front-end development and practical full-stack project fundamentals.</p>
                <div className="tag-list">
                  {["HTML5", "CSS3", "JavaScript", "PHP", "CMS", "Git", "GitHub", "Python"].map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <div className="skill-bars">
                {skills.map(([name, value]) => (
                  <div className="skill-row" key={name}>
                    <div className="skill-meta"><span>{name}</span><strong>{value}%</strong></div>
                    <div className="skill-track"><span style={{ "--level": `${value}%` }}></span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="page-shell">
            <div className="section-heading work-heading">
              <div><p className="section-label">03 / Selected work</p><h2>Projects.</h2></div>
              <p>A small collection of academic and personal projects.</p>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <a href={project.href} target={project.href.endsWith(".pdf") ? "_self" : "_blank"} rel="noreferrer" className="project-image" aria-label={project.title}>
                    <img src={project.image} alt="" />
                    <span className="project-number">0{index + 1}</span>
                  </a>
                  <div className="project-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <a href={project.href} target={project.href.endsWith(".pdf") ? "_self" : "_blank"} rel="noreferrer">{project.action}<Icon name="arrow" /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="page-shell">
            <div className="contact-grid">
              <div className="contact-copy">
                <p className="section-label">04 / Contact</p>
                <h2>Let’s work<br />together.</h2>
                <p>Available for internships, entry-level roles and project collaborations.</p>
                <div className="contact-links">
                  <a href="mailto:sujalchhetrikarki@gmail.com"><Icon name="mail" /> sujalchhetrikarki@gmail.com</a>
                  <a href="tel:+9779845808198"><Icon name="phone" /> +977 9845808198</a>
                </div>
              </div>
              <form className="contact-form" onSubmit={sendMessage}>
                <label>Name<input name="name" placeholder="Your name" required /></label>
                <label>Email<input name="email" type="email" placeholder="yourname@gmail.com" required /></label>
                <label>Message<textarea name="message" rows="5" placeholder="Tell me about your project" required /></label>
                <button className="button primary" type="submit">Send message <Icon name="arrow" /></button>
                <p className="form-notice" aria-live="polite">{notice}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="page-shell footer-grid">
          <a className="brand" href="#home">SCK<span>.</span></a>
          <p>© 2026 Sujal Chhetri Karki</p>
          <div className="socials">
            <a href="https://github.com/SujalChhetrikarki" target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href="https://www.linkedin.com/in/sujal-chhetri-karki-2466ba316/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href="https://www.instagram.com/sujal_chhetri_karki/" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
            <a href="https://www.facebook.com/sujal.chhetri.karki" target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
