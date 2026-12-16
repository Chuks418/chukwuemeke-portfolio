

import './App.css';
import { SpeedInsights } from '@vercel/speed-insights/react';

const skillGroups = [
  {
    title: 'FRONTEND DEVELOPMENT',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'React Router', 'Material UI'],
  },
  {
    title: 'BACKEND DEVELOPMENT',
    skills: ['Node.js', 'REST APIs', 'Authentication', 'Input Validation', 'API Security'],
  },
  {
    title: 'DATABASES & TESTING',
    skills: ['SQLite', 'Database Operations', 'Node.js Test Runner', 'Automated Testing'],
  },
  {
    title: 'TOOLS & WORKFLOW',
    skills: ['Git', 'GitHub', 'npm', 'Command Line', 'CI Workflows'],
  },
];

const projects = [
  {
    number: '01',
    type: 'FULL-STACK TEAM PROJECT',
    name: 'EventHub',
    description:
      'A collaborative full-stack event ticketing and booking platform featuring user authentication, event discovery, ticket reservations, waitlist management and QR-code ticket validation.',
    contributions: [
      'Implemented backend booking and ticket-management workflows.',
      'Worked on partial waitlist allocation and subsequent seat offers.',
      'Implemented staff-event assignment and access-controlled check-in.',
      'Contributed to React frontend development and booking workflows.',
      'Worked on application security, validation and automated testing.',
    ],
    stack: [
      'React',
      'Vite',
      'JavaScript',
      'Node.js',
      'SQLite',
      'REST APIs',
    ],
    link: 'https://github.com/Chuks418/group-100-event-management-system',
  },
  {
    number: '02',
    type: 'INDIVIDUAL CAPSTONE PROJECT',
    name: 'DSA Capstone Project',
    description:
      'An independently developed event ticketing application built with Node.js and SQLite, demonstrating backend engineering, database management, secure ticket validation and automated testing.',
    contributions: [
      'Designed and developed backend application functionality using Node.js ES modules.',
      'Integrated SQLite using Node.js built-in database support.',
      'Implemented signed ticket-token generation and validation.',
      'Developed QR-code ticket workflows for ticket verification.',
      'Implemented request rate limiting and security headers.',
      'Wrote automated tests using the Node.js built-in test runner.',
    ],
    stack: [
      'Node.js',
      'JavaScript',
      'SQLite',
      'ES Modules',
      'node:test',
    ],
    link: 'https://github.com/Chuks418/DSA-CAPSTONE-PROJECT-ESEKA-CHUKWUEMEKE',
  },
];

const journey = [
  {
    date: 'OCT 2026 — PRESENT',
    title: 'Full-Stack Software Development Training',
    organisation: 'TS Academy',
    description:
      'Developing practical software engineering skills across frontend and backend development, problem-solving and application building.',
  },
  {
    date: 'SEP 2026 — DEC 2026',
    title: 'Frontend & Backend Development Training',
    organisation: 'Learnlive DSA Incubator Hub',
    description:
      'Practical learning in web development, JavaScript, frontend technologies, backend concepts and data structures and algorithms.',
  },
  {
    date: '2014 — 2019',
    title: 'Bachelor of Pharmacy (B.Pharm)',
    organisation: 'Delta State University, Abraka',
    description:
      'Developed a foundation in healthcare, analytical thinking, attention to detail and patient-centred problem-solving.',
  },
];

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}

function App() {
  return (
    <>
      <SpeedInsights />
      <header className="navbar">
        <a className="logo" href="#home" aria-label="Chukwuemeke Eseka home">
          CE<span>.</span>
        </a>

<nav aria-label="Main navigation">
  <a href="#about">About</a>
  <a href="#experience">Experience</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#journey">Journey</a>
  <a className="nav-contact" href="#contact">Contact ↗</a>
</nav>

      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES
            </div>

            <SectionLabel>FULL-STACK SOFTWARE DEVELOPER</SectionLabel>

            <h1>
              Hi, I'm <span>Chukwuemeke.</span>
              <br />
              I build digital
              <br />
              experiences.
            </h1>

            <p className="hero-description">
              I am an aspiring full-stack software developer with a background
              in pharmacy. I build user-focused web applications, working
              across frontend interfaces, backend services and databases.
            </p>


<div className="hero-actions">
  <a className="button button-primary" href="#projects">
    Explore my work <span>↗</span>
  </a>

  <a className="button button-outline" href="#contact">
    Get in touch
  </a>

  <a
    className="button button-outline"
    href="/Chukwuemeke_Eseka_Resume.PDF"
    download="Chukwuemeke_Eseka_Resume.PDF"
  >
    Download CV ↓
  </a>
</div>



            <p className="hero-location">
              <span>⌖</span> Benin City, Edo State, Nigeria
            </p>
          </div>

          <div className="hero-portrait-wrap">
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <img
                src="/profile.jpg"
                alt="Portrait of Chukwuemeke Eseka"
                className="hero-portrait"
              />
            </div>
            <div className="portrait-caption">
              <span>CHUKWUEMEKE ESEKA</span>
              <span>DEVELOPING WITH PURPOSE.</span>
            </div>
          </div>
        </section>

        <section className="highlights">
          <div>
            <span className="highlight-number">01</span>
            <p>Frontend development</p>
          </div>
          <div>
            <span className="highlight-number">02</span>
            <p>Backend development</p>
          </div>
          <div>
            <span className="highlight-number">03</span>
            <p>Database & API integration</p>
          </div>
          <div>
            <span className="highlight-number">04</span>
            <p>Testing & problem-solving</p>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <SectionLabel>01 / ABOUT ME</SectionLabel>
            <h2>
              Different background.
              <br />
              <span>One passion for solving problems.</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-intro">
              <p>
                I'm Chukwuemeke Eseka, a registered pharmacist transitioning
                into full-stack software development.
              </p>
              <p>
                My experience in pharmacy has strengthened my attention to
                detail, analytical thinking and commitment to getting things
                right. I bring these qualities into the way I approach
                software development.
              </p>
            </div>

            <div className="about-detail">
              <p>
                I enjoy building applications from the user interface through
                to the backend systems that power them. I am particularly
                interested in creating reliable, practical digital solutions
                and exploring opportunities where technology can improve
                everyday experiences, including healthcare.
              </p>
              <p>
                I am continuously learning, building projects and improving
                my ability to work across the full software development
                process.
              </p>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <SectionLabel>02 / PROFESSIONAL EXPERIENCE</SectionLabel>
            <h2>
              Professional experience.
              <br />
              <span>A foundation built on responsibility.</span>
            </h2>
            <p className="section-description">
              My pharmacy experience has shaped my approach to problem-solving,
              accuracy, teamwork and delivering reliable services.
            </p>
          </div>

          <div className="experience-list">
            <article className="experience-card">
              <div className="experience-meta">
                <span>JAN 2026 — PRESENT</span>
                <span>PHARMACY</span>
              </div>
              <h3>Pharmacist / Pharmacy Operations</h3>
              <h4>S. U. Assurance Pharmacy</h4>
              <p>
                Supporting pharmacy operations and patient-focused
                pharmaceutical care, ensuring accurate dispensing,
                prescription review, medication safety and effective
                patient counselling.
              </p>
            </article>

            <article className="experience-card">
              <div className="experience-meta">
                <span>2023 — 2025</span>
                <span>PHARMACY</span>
              </div>
              <h3>Superintendent Pharmacist / Head of Pharmacy Operations</h3>
              <h4>Emjehis Pharmacy &amp; Stores</h4>
              <p>
                Led day-to-day pharmacy operations, supervised professional
                practice and dispensing activities, managed medication
                inventory and upheld regulatory and patient-safety standards.
              </p>
            </article>
          </div>
        </section>


        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <SectionLabel>03 / TECHNICAL SKILLS</SectionLabel>
            <h2>
              Technologies I use to
              <br />
              <span>bring ideas to life.</span>
            </h2>
            <p className="section-description">
              My current tools and technologies across frontend, backend
              and software development workflows.
            </p>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <SectionLabel>04 / SELECTED PROJECTS</SectionLabel>
            <h2>
              Turning ideas into
              <br />
              <span>working applications.</span>
            </h2>
            <p className="section-description">
              A selection of projects through which I apply and develop my
              frontend and backend skills.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>

<div className="project-top">
  <span className="project-number">{project.number}</span>
  <span className="project-type">{project.type}</span>
</div>

                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <h4 className="contribution-heading">PROJECT HIGHLIGHTS</h4>
                <ul className="contribution-list">
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="project-stack">
                  {project.stack.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source code <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section capabilities-section">
          <div className="section-heading">
            <SectionLabel>05 / WHAT I DO</SectionLabel>
            <h2>
              Working across the
              <br />
              <span>full development stack.</span>
            </h2>
          </div>

          <div className="capabilities-grid">
            <article className="capability-card">
              <span className="capability-number">01</span>
              <h3>Frontend Development</h3>
              <p>
                Building responsive and accessible user interfaces with
                HTML, CSS, JavaScript and React.
              </p>
            </article>

            <article className="capability-card">
              <span className="capability-number">02</span>
              <h3>Backend Development</h3>
              <p>
                Developing server-side application logic, authentication,
                validation and REST API functionality with Node.js.
              </p>
            </article>

            <article className="capability-card">
              <span className="capability-number">03</span>
              <h3>Databases & Integration</h3>
              <p>
                Working with SQLite, database operations and the integration
                of frontend applications with backend services.
              </p>
            </article>

            <article className="capability-card">
              <span className="capability-number">04</span>
              <h3>Testing & Reliability</h3>
              <p>
                Applying automated testing, input validation and
                problem-solving to improve application reliability.
              </p>
            </article>
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="section-heading">
            <SectionLabel>06 / MY JOURNEY</SectionLabel>
            <h2>
              Learning, building
              <br />
              <span>and growing.</span>
            </h2>
          </div>

          <div className="journey-list">
            {journey.map((item) => (
              <article className="journey-item" key={item.title}>
                <span className="journey-date">{item.date}</span>
                <div>
                  <h3>{item.title}</h3>
                  <h4>{item.organisation}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <SectionLabel>07 / GET IN TOUCH</SectionLabel>
          <h2>
            Let's build something
            <br />
            <span>meaningful together.</span>
          </h2>
          <p className="contact-description">
            I'm open to software development internships, learning
            opportunities and collaborations. If you have an opportunity
            or would like to connect, feel free to reach out.
          </p>

          <a
            className="button button-primary"
            href="mailto:esekachukwuemeke@outlook.com"
          >
            Send me an email <span>↗</span>
          </a>

          <div className="social-links">
            <a
              href="https://github.com/Chuks418"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/chukwuemeke-eseka-556371131"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="mailto:esekachukwuemeke@outlook.com">
              Email ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo" href="#home">
          CE<span>.</span>
        </a>
        <p>Designed and built by Chukwuemeke Eseka.</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
	
