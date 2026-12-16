import './App.css'

const skills = [
  'JavaScript', 'Python', 'HTML5', 'CSS3',
  'React', 'Vite', 'React Router', 'Material UI',
  'Node.js', 'REST APIs', 'SQLite', 'Git & GitHub'
]

const projects = [
  {
    number: '01',
    name: 'EventHub',
    type: 'FULL-STACK TEAM PROJECT',
    description:
      'An event ticketing and booking platform with authentication, event bookings, ticket management, waitlist allocation and QR-code check-in.',
    stack: ['React', 'Vite', 'Node.js', 'SQLite'],
    link: 'https://github.com/Chuks418/group-100-event-management-system'
  },
  {
    number: '02',
    name: 'Data Structures & Algorithms Capstone',
    type: 'INDIVIDUAL PROJECT',
    description:
      'A Node.js application exploring structured backend development, SQLite database operations, ticket-token validation and automated testing.',
    stack: ['Node.js', 'SQLite', 'ES Modules', 'node:test'],
    link: 'https://github.com/Chuks418/DSA-CAPSTONE-PROJECT-ESEKA-CHUKWUEMEKE'
  }
]

function App() {
  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo">CE<span>.</span></a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-contact">Contact ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              AVAILABLE FOR SOFTWARE DEVELOPMENT INTERNSHIPS
            </p>

            <h1>
              Hi, I'm <span>Chukwuemeke</span>.
              <br />
              I build solutions
              <br />
              with code.
            </h1>

            <p className="hero-description">
              Aspiring full-stack developer and registered pharmacist
              passionate about building reliable, useful and user-centred
              digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button primary-button">
                Explore my projects ↗
              </a>
              <a href="#contact" className="button secondary-button">
                Get in touch
              </a>
            </div>

            <div className="hero-location">
              <span>⌖</span> Benin City, Edo State, Nigeria
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>MY APPROACH</span>
                <span className="visual-icon">✳</span>
              </div>
              <div className="code-lines">
                <p><span className="code-purple">const</span> developer = {'{'}</p>
                <p className="indent">name: <span className="code-green">'Chukwuemeke'</span>,</p>
                <p className="indent">background: <span className="code-green">'Pharmacy'</span>,</p>
                <p className="indent">focus: <span className="code-green">'Software'</span>,</p>
                <p className="indent">mindset: <span className="code-green">'Always learning'</span></p>
                <p>{'}'}</p>
              </div>
              <div className="visual-bottom">
                <span>LEARN</span>
                <span>BUILD</span>
                <span>IMPROVE</span>
              </div>
            </div>
            <div className="visual-decoration decoration-one"></div>
            <div className="visual-decoration decoration-two"></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>Different background.<br /><span>One problem-solving mindset.</span></h2>
          </div>

          <div className="about-content">
            <p>
              I'm a registered pharmacist transitioning into software
              development. My experience in healthcare has strengthened
              my attention to detail, analytical thinking and commitment
              to building solutions people can rely on.
            </p>
            <p>
              I'm developing my skills in frontend and backend technologies
              through structured training and practical projects. I'm
              particularly interested in software engineering and the
              potential of technology to improve healthcare.
            </p>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">02 / TECHNOLOGIES</p>
            <h2>Tools I use to <span>build.</span></h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill}>
                <span className="skill-mark">✳</span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Projects I've <span>worked on.</span></h2>
            <p className="section-description">
              Practical projects where I apply what I'm learning.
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

                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View source code ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section journey-section">
          <div className="section-heading">
            <p className="eyebrow">04 / MY JOURNEY</p>
            <h2>Learning and <span>growing.</span></h2>
          </div>

          <div className="journey-list">
            <div className="journey-item">
              <span className="journey-date">OCT 2026 – PRESENT</span>
              <div>
                <h3>TS Academy</h3>
                <p>Full-Stack Software Development Training</p>
              </div>
            </div>

            <div className="journey-item">
              <span className="journey-date">SEP – DEC 2026</span>
              <div>
                <h3>Learnlive DSA Incubator Hub</h3>
                <p>Frontend and Backend Development Training</p>
              </div>
            </div>

            <div className="journey-item">
              <span className="journey-date">2014 – 2019</span>
              <div>
                <h3>Delta State University, Abraka</h3>
                <p>Bachelor of Pharmacy (B.Pharm)</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h2>Have an opportunity<br />or idea? <span>Let's talk.</span></h2>
          <p className="contact-description">
            I'm open to software development internships, collaborations
            and opportunities to learn and contribute.
          </p>

          <a href="mailto:esekachukwuemeke@outlook.com" className="button primary-button">
            Send me an email ↗
          </a>

          <div className="social-links">
            <a href="https://github.com/Chuks418" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/chukwuemeke-eseka-556371131" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="mailto:esekachukwuemeke@outlook.com">Email ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">CE<span>.</span></a>
        <p>Designed and built by Chukwuemeke Eseka.</p>
        <p>© {new Date().getFullYear()}</p>
      </footer>
    </>
  )
}

export default App
