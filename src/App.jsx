
import { useEffect, useState } from "react";

import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Send,
  Server,
  Sun,
  Wrench,
  X
} from "lucide-react";

import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups
} from "./data";

// Skill icons
const iconMap = {
  code: Code2,
  layout: Layers3,
  server: Server,
  database: Database,
  wrench: Wrench,
  layers: Layers3
};

// HEADER
function Header({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="site-header">
      <nav className="nav-wrap container">

        <a className="brand" href="#home" aria-label="Mohan Sai home">
          <span className="brand-mark">M</span>
          <span>
            mohan<span className="brand-dot">.</span>
          </span>
        </a>

        <button
          className="mobile-menu icon-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>

          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

        </div>
      </nav>
    </header>
  );
}

// SECTION HEADING
function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

// PROJECT IMAGE
function ProjectVisual({ project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`project-visual ${project.visual || ""}`}>

      {!imageError && project.image ? (
        <img
          src={project.image}
          alt={`${project.name} project screenshot`}
          className="project-image"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="project-image-fallback">
          <Code2 size={42} />
          <span>{project.name}</span>
          <small>Project preview unavailable</small>
        </div>
      )}

    </div>
  );
}

// MAIN APP
function App() {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("mohan-portfolio-theme") || "dark";
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Theme management
  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    localStorage.setItem("mohan-portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(current =>
      current === "dark" ? "light" : "dark"
    );
  };

  // Contact form
  const submitContact = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>

      <Header theme={theme} toggleTheme={toggleTheme} />

      <main>

        {/* HERO SECTION */}

        <section className="hero container" id="home">

          <div className="hero-copy">

            <div className="availability">
              <span className="status-dot" />
              Open to entry-level opportunities
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              Chintakrindi
              <br />
              <span>Venkata Mohan Sai.</span>
            </h1>

            <h2 className="hero-role">
              Python Full Stack Developer
            </h2>

            <p className="hero-description">
              I build responsive web applications and practical
              software solutions with{" "}
              <strong>
                React.js, Python, Django and MongoDB.
              </strong>{" "}
              I enjoy turning ideas into useful digital experiences
              and continuously improving my engineering skills.
            </p>

            <div className="hero-actions">

              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button secondary"
                href="/resume.pdf"
                download="Mohan-Sai-Resume.pdf"
              >
                <Download size={17} />
                Download resume
              </a>

            </div>

            <div className="social-row">

              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} /> LinkedIn
              </a>

              <a href={`mailto:${profile.email}`}>
                <Mail size={18} /> Email
              </a>

            </div>

          </div>

          {/* HERO DECORATION */}

          <div className="hero-art" aria-label="Decorative code illustration">

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="code-card">

              <div className="code-card-head">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>

              <div className="code-lines">

                <p><em>const</em> developer = {"{"}</p>
                <p className="indent"><b>name:</b> <strong>"Mohan Sai"</strong>,</p>
                <p className="indent"><b>role:</b> <strong>"Full Stack Developer"</strong>,</p>
                <p className="indent"><b>stack:</b> [</p>
                <p className="indent2">"React", "Python",</p>
                <p className="indent2">"Django", "MongoDB"</p>
                <p className="indent">],</p>
                <p className="indent"><b>mindset:</b> <strong>"Always learning"</strong></p>
                <p>{"};"}</p>
                <p className="code-cursor">▍</p>

              </div>

            </div>

            <div className="float-chip chip-react">
              <Code2 size={17} /> React.js
            </div>

            <div className="float-chip chip-python">
              Py&nbsp; Python
            </div>

            <div className="float-chip chip-db">
              <Database size={16} /> MongoDB
            </div>

            <div className="hero-orb">
              {"{"}
              <br />
              <span>01</span>
              <br />
              {"}"}
            </div>

          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>

        </section>

        {/* ABOUT SECTION */}

        <section className="section container" id="about">

          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title="Curious by nature. Builder by choice."
          />

          <div className="about-grid">

            <div className="about-copy">

              <p className="lead">
                I'm an aspiring software developer interested
                in creating useful, reliable and easy-to-use applications.
              </p>

              <p>
                My work spans frontend interfaces, backend APIs
                and database integration. Through projects and
                internship experience, I've developed a practical
                foundation in building web applications and
                collaborating through development workflows.
              </p>

              <p>
                I'm currently focused on growing as a Python
                Full Stack Developer, strengthening my
                problem-solving skills and learning from
                real-world engineering challenges.
              </p>

              <a className="text-link" href="#contact">
                Let's connect <ArrowUpRight size={16} />
              </a>

            </div>

            <div className="about-facts">

              <div className="fact-card">
                <Code2 />
                <strong>Full Stack</strong>
                <span>Frontend + Backend</span>
              </div>

              <div className="fact-card">
                <GraduationCap />
                <strong>B.Tech 2026</strong>
                <span>ECE · VR Siddhartha</span>
              </div>

              <div className="fact-card">
                <BriefcaseBusiness />
                <strong>Internship</strong>
                <span>Full-Stack · Corizo</span>
              </div>

              <div className="fact-card">
                <Layers3 />
                <strong>Project focused</strong>
                <span>Learning by building</span>
              </div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section className="section section-muted" id="skills">

          <div className="container">

            <SectionHeading
              eyebrow="MY TOOLKIT"
              title="Skills & technologies"
              description="The tools and concepts I use to design, build and improve applications."
            />

            <div className="skills-grid">

              {skillGroups.map(group => {

                const Icon = iconMap[group.icon] || Code2;

                return (
                  <article className="skill-card" key={group.title}>

                    <div className="skill-icon">
                      <Icon size={21} />
                    </div>

                    <h3>{group.title}</h3>

                    <div className="skill-tags">

                      {group.skills.map(skill => (
                        <span key={skill}>{skill}</span>
                      ))}

                    </div>

                  </article>
                );
              })}

            </div>

          </div>

        </section>

        {/* PROJECTS SECTION */}

        <section className="section container" id="projects">

          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Projects I've worked on"
            description="A selection of applications and academic work that reflect my learning and practical development experience."
          />

          <div className="projects-list">

            {projects.map(project => (

              <article
                className={`project-card ${project.accent || ""}`}
                key={project.number}
              >

                {/* ACTUAL PROJECT IMAGE FROM DATA.JS */}
                <ProjectVisual project={project} />

                <div className="project-info">

                  <div className="project-meta">
                    <span>{project.number} / FEATURED PROJECT</span>
                    <span>{project.category}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">

                    {project.stack.map(item => (
                      <span key={item}>{item}</span>
                    ))}

                  </div>

                  <div className="project-links">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo <ExternalLink size={15} />
                    </a>

                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code <Github size={15} />
                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* EXPERIENCE AND EDUCATION */}

        <section className="section section-muted" id="experience">

          <div className="container">

            <SectionHeading
              eyebrow="MY JOURNEY"
              title="Experience & education"
            />

            <div className="journey-grid">

              {/* EXPERIENCE */}

              <div className="journey-column">

                <h3 className="column-title">
                  <BriefcaseBusiness size={19} />
                  Experience
                </h3>

                {experience.map(item => (

                  <article
                    className="timeline-card"
                    key={item.organization}
                  >

                    <span className="timeline-period">
                      {item.period}
                    </span>

                    <h4>{item.role}</h4>

                    <strong>{item.organization}</strong>

                    <p>{item.description}</p>

                    <ul>
                      {item.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                  </article>

                ))}

              </div>

              {/* EDUCATION AND CERTIFICATIONS */}

              <div className="journey-column">

                <h3 className="column-title">
                  <GraduationCap size={20} />
                  Education
                </h3>

                <article className="timeline-card">

                  <span className="timeline-period">
                    {education.year}
                  </span>

                  <h4>{education.degree}</h4>

                  <strong>{education.branch}</strong>

                  <p>{education.institution}</p>

                  <span className="muted-text">
                    {education.location}
                  </span>

                </article>

                <h3 className="column-title cert-title">
                  <Check size={19} />
                  Certifications
                </h3>

                <article className="timeline-card cert-card">

                  <ul>
                    {certifications.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                </article>

              </div>

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="contact-section" id="contact">

          <div className="container contact-grid">

            <div>

              <span className="eyebrow">
                HAVE A PROJECT OR OPPORTUNITY?
              </span>

              <h2>
                Let's build
                <br />
                <span>something meaningful.</span>
              </h2>

              <p>
                I'm open to entry-level software development
                opportunities, collaborations and conversations
                about technology.
              </p>

              <a
                className="contact-email"
                href={`mailto:${profile.email}`}
              >
                <Mail size={18} />
                {profile.email}
                <ArrowUpRight size={17} />
              </a>

              <div className="contact-social">

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github /> GitHub
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin /> LinkedIn
                </a>

              </div>

            </div>

            <form className="contact-form" onSubmit={submitContact}>

              <label>
                Your name

                <input
                  required
                  value={form.name}
                  onChange={event =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter your name"
                />
              </label>

              <label>
                Your email

                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={event =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="name@example.com"
                />
              </label>

              <label>
                Message

                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={event =>
                    setForm({ ...form, message: event.target.value })
                  }
                  placeholder="Tell me a little about your opportunity..."
                />
              </label>

              <button
                className="button primary submit-button"
                type="submit"
              >
                Prepare email <Send size={16} />
              </button>

              <small>
                This form opens your email application; it does
                not store or transmit your message on this website.
              </small>

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="site-footer">

        <div className="container footer-inner">

          <a className="brand" href="#home">
            <span className="brand-mark">M</span>
            <span>
              mohan<span className="brand-dot">.</span>
            </span>
          </a>

          <span>
            Designed & built by Mohan Sai · © {new Date().getFullYear()}
          </span>

          <a href="#home" className="back-top">
            Back to top ↑
          </a>

        </div>

      </footer>

    </>
  );
}

export default App;
