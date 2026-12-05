import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
} from 'lucide-react';
import CursorCharacter from "./components/CursorCharacter";
import {
  ABOUT_CONTENT,
  CERTIFICATIONS,
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  HERO_CONTENT,
  PROJECTS,
  SKILLS,
} from './data/portfolio';

function LinkedInIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function App() {
  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-dot" aria-hidden="true" />
            <span>MONU MISHRA</span>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#experience" className="nav-link">
              Experience
            </a>
            <a href="#credentials" className="nav-link">
              Education
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-label="Introduction">
          <div className="container hero-grid">
            <div>
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>AI / ML Engineer · Hyderabad</span>
              </div>

              <h1 className="hero-title">
                I BUILD AI THAT{' '}
                <span className="hero-title-accent">ACTUALLY WORKS.</span>
              </h1>

              <p className="hero-subtitle">{HERO_CONTENT.subheadline}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  <span>View Projects</span>
                  <ArrowDownRight size={18} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn btn-secondary">
                  <Mail size={17} aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            <CursorCharacter />
          </div>
        </section>

        <section id="about" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">01 · About</p>
                <h2 className="section-title">Practical ML, from data to demo.</h2>
              </div>
            </div>

            <div className="about-grid">
              <div>
                <p className="about-lead">{ABOUT_CONTENT.lead}</p>
                {ABOUT_CONTENT.details.map((paragraph) => (
                  <p key={paragraph} className="about-copy">
                    {paragraph}
                  </p>
                ))}
              </div>

              <aside className="about-facts" aria-label="Quick facts">
                <div className="fact-row">
                  <div className="fact-label">Degree</div>
                  <div className="fact-value">
                    BCA, Pragnya Degree College, Osmania University (2023–2026)
                  </div>
                </div>
                <div className="fact-row">
                  <div className="fact-label">Internship</div>
                  <div className="fact-value">
                    AI Engineer Intern at Rubixe.com (May–Sep 2026)
                  </div>
                </div>
                <div className="fact-row">
                  <div className="fact-label">Base</div>
                  <div className="fact-value">Hyderabad, India</div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">02 · Projects</p>
                <h2 className="section-title">Selected Work</h2>
              </div>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project, index) => (
                <article key={project.id} className="project-card">
                  <div>
                    <div className="project-index">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                  </div>

                  <div>
                    <ul className="tech-list" aria-label={`Technologies used in ${project.title}`}>
                      {project.tech.map((item) => (
                        <li key={item} className="tech-pill">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="project-footer" style={{ marginTop: '1.1rem' }}>
                      <a
                        href={project.href}
                        className="project-link"
                        target={project.isExternal ? '_blank' : undefined}
                        rel={project.isExternal ? 'noopener noreferrer' : undefined}
                      >
                        <span>{project.linkLabel}</span>
                        {project.isExternal ? (
                          <ArrowUpRight size={17} aria-hidden="true" />
                        ) : (
                          <ArrowDownRight size={17} aria-hidden="true" />
                        )}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">03 · Skills</p>
                <h2 className="section-title">Tools &amp; Stack</h2>
              </div>
            </div>

            <div className="skills-grid">
              {SKILLS.map((skill) => (
                <span key={skill} className="skill-chip">
                  <span className="skill-dot" aria-hidden="true" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">04 · Experience</p>
                <h2 className="section-title">Internship</h2>
              </div>
            </div>

            <article className="experience-card">
              <div className="experience-top">
                <h3 className="experience-role">
                  <Briefcase
                    size={20}
                    aria-hidden="true"
                    style={{
                      display: 'inline',
                      verticalAlign: '-3px',
                      marginRight: '0.55rem',
                      color: 'var(--terracotta)',
                    }}
                  />
                  {EXPERIENCE.role}{' '}
                  <span className="experience-company">· {EXPERIENCE.company}</span>
                </h3>
                <span className="period-badge">{EXPERIENCE.period}</span>
              </div>
              <p className="experience-summary">{EXPERIENCE.summary}</p>
            </article>
          </div>
        </section>

        <section id="credentials" className="section section-alt">
          <div className="container two-col-sections">
            <div>
              <div className="section-header">
                <div>
                  <p className="section-kicker">05 · Certifications</p>
                  <h2 className="section-title">Credentials</h2>
                </div>
              </div>

              <div className="stack-list">
                {CERTIFICATIONS.map((cert) => (
                  <article key={cert.title} className="info-card">
                    <h3 className="info-card-title">
                      <Award
                        size={17}
                        aria-hidden="true"
                        style={{
                          display: 'inline',
                          verticalAlign: '-2px',
                          marginRight: '0.45rem',
                          color: 'var(--terracotta)',
                        }}
                      />
                      {cert.title}
                    </h3>
                    {cert.detail && (
                      <span className="info-card-badge">{cert.detail}</span>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <div>
              <div className="section-header">
                <div>
                  <p className="section-kicker">06 · Education</p>
                  <h2 className="section-title">Academic &amp; Training</h2>
                </div>
              </div>

              <div className="stack-list">
                {EDUCATION.map((edu) => (
                  <article key={edu.title} className="info-card">
                    <h3 className="info-card-title">
                      <GraduationCap
                        size={18}
                        aria-hidden="true"
                        style={{
                          display: 'inline',
                          verticalAlign: '-3px',
                          marginRight: '0.45rem',
                          color: 'var(--plum)',
                        }}
                      />
                      {edu.title}
                    </h3>
                    <p className="info-card-meta">{edu.institution}</p>
                    <span className="info-card-badge">{edu.periodOrDetail}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="contact-panel">
              <div>
                <p className="contact-kicker">07 · Contact</p>
                <h2 className="contact-title">Let&apos;s build something useful.</h2>
                <p className="contact-copy">
                  Open to AI/ML engineering roles, internships, and practical ML projects.
                  Reach out directly via email, LinkedIn, or GitHub.
                </p>
              </div>

              <div className="contact-links">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="contact-link-card"
                >
                  <div className="contact-link-left">
                    <Mail size={20} aria-hidden="true" />
                    <div>
                      <span className="contact-link-label">Email</span>
                      <span className="contact-link-value">{CONTACT.email}</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card"
                >
                  <div className="contact-link-left">
                    <LinkedInIcon />
                    <div>
                      <span className="contact-link-label">LinkedIn</span>
                      <span className="contact-link-value">
                        linkedin.com/in/monu-mishra-b55998357
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card"
                >
                  <div className="contact-link-left">
                    <GitHubIcon />
                    <div>
                      <span className="contact-link-label">GitHub</span>
                      <span className="contact-link-value">github.com/alfrid420</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          Monu Mishra · AI/ML Engineer · Hyderabad
        </div>
      </footer>
    </>
  );
}

export default App;
