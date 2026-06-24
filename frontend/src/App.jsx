import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* Hero Section */}
      <section className="hero">
        <h1>Hi, I'm Sugaash</h1>
        <h2>Frontend Developer</h2>
        <p>
          Passionate about building responsive websites and
          modern web applications using React.js, JavaScript,
          HTML, CSS, and MongoDB.
        </p>

        <a href="#contact">
          <button>Contact Me</button>
        </a>
      </section>

      {/* About */}
      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a web developer interested in creating modern,
          responsive, and user-friendly applications. I enjoy
          learning new technologies and solving real-world
          problems through software development.
        </p>
      </section>

      {/* Skills */}
      <section className="skills">
        <h2>Skills</h2>

        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS</li>
          <li>Node JS</li>
          <li>Express JS</li>
          <li>MongoDB</li>
          <li>Git & GitHub</li>
        </ul>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>
          <p>
            Built using React, Node.js, Express, and MongoDB.
            Allows attendance tracking and reporting.
          </p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            Personal portfolio website showcasing projects,
            skills, and achievements.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="education">
        <h2>Education</h2>

        <p>
          Bachelor of Engineering (B.E)
        </p>

        <p>
          Electronics and Instrumentation Engineering
        </p>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2>Contact</h2>

        <p>Email: sugaash@example.com</p>

        <p>Phone: +91 XXXXX XXXXX</p>

        <p>Location: Tamil Nadu, India</p>
      </section>

      <footer>
        <p>© 2026 Sugaash. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;