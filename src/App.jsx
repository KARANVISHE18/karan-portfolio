
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Brain,
  Database,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";
import "./App.css";
import Scene3D from "./Scene3D";

function AvatarVideo() {
  const videoRef = useRef(null);

  const handleMouseEnter = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;

      await video.play();
      console.log("Introduction video playing with sound.");
    } catch (error) {
      console.error("Introduction playback failed:", error.name, error.message);
    }
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    try {
      video.currentTime = 0;
    } catch (error) {
      console.error("Could not reset video:", error);
    }
  };

  return (
    <div
      className="hero-video-wrap"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ userSelect: "none" }}
    >
      <div
        className="hero-video-glow"
        style={{ pointerEvents: "none" }}
      />

      <video
        ref={videoRef}
        className="hero-video"
        src="/videos/karan-intro.mp4"
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        draggable={false}
        onContextMenu={(event) => event.preventDefault()}
        onError={(event) => {
          console.error("Video file error:", event.currentTarget.error);
        }}
        style={{
          pointerEvents: "auto",
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
      />
    </div>
  );
}

const skills = [
  {
    icon: <Code2 />,
    title: "Programming",
    items: "Python, SQL, JavaScript",
  },
  {
    icon: <Brain />,
    title: "AI & Machine Learning",
    items: "Machine Learning, Generative AI, NLP, Prompt Engineering",
  },
  {
    icon: <Database />,
    title: "Data & Tools",
    items: "NumPy, Pandas, Matplotlib, FastAPI, Docker, Git",
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Testing & Development",
    items: "Software Testing, Test Cases, Bug Reporting, React",
  },
];

const projects = [
  {
    number: "01",
    name: "NEXUS",
    type: "AI-POWERED CI/CD MONITORING",
    description:
      "An intelligent CI/CD monitoring platform that analyzes GitHub Actions workflows, tracks build health, identifies bottlenecks, and uses an LLM to explain pipeline failures. It also supports a human-approved workflow for creating automated fix pull requests.",
    tags: ["React", "Python", "FastAPI", "SQLite", "GitHub Actions", "Groq AI"],
    link: "https://github.com/KARANVISHE18",
  },
  {
    number: "02",
    name: "Online Examination System",
    type: "AUTOMATED EXAM PROCTORING",
    description:
      "A web-based examination platform designed to manage online tests and monitor exam sessions. It combines real-time data flow with object detection and face tracking to support exam monitoring and security checks.",
    tags: ["Python", "Flask", "YOLO", "OpenCV", "Face-API"],
    link: "https://github.com/KARANVISHE18",
  },
];

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a className="logo" href="#home">
          KV<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-contact" href="#contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-scene">
            <Scene3D />
          </div>

          <div className="hero-content">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Hi, I'm
              <br />
              <span>Karan Vishe.</span>
            </motion.h1>

            <motion.h2
              className="hero-role"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              AI/ML Enthusiast & Software Developer
            </motion.h2>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              I build intelligent applications and practical software
              solutions by combining Python, AI, and modern web technologies.
              I'm currently pursuing my Bachelor's degree in Computer Science
              and Design.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </motion.div>

            <div className="hero-socials">
              <a
                href="https://github.com/KARANVISHE18"
                target="_blank"
                rel="noreferrer"
              >
                GH <span>GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/karan-vishe"
                target="_blank"
                rel="noreferrer"
              >
                in <span>LinkedIn</span>
              </a>

              <a href="mailto:karanvishe18@gmail.com">
                <Mail size={17} /> <span>Email</span>
              </a>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="video-caption">
              <span className="video-caption-dot" />
              A QUICK INTRODUCTION
            </div>

            <AvatarVideo />

            <p className="video-note">
              Hover over my introduction to hear me speak.
            </p>
          </motion.div>

          <div className="scroll-indicator">
            <span /> SCROLL TO EXPLORE
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="section-label">01 / ABOUT ME</p>
            <h2>
              Turning ideas into <span>real solutions.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p>
                I'm Karan, a Computer Science and Design student interested in
                Artificial Intelligence, Machine Learning, and software
                development.
              </p>

              <p>
                I enjoy understanding how things work, solving problems, and
                building projects that connect technology with real-world
                needs. I'm continuously improving my development, analytical,
                and testing skills.
              </p>
            </div>

            <div className="about-stats">
              <div>
                <strong>2027</strong>
                <span>Expected Graduation</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Featured Projects</span>
              </div>

              <div>
                <strong>AI + Dev</strong>
                <span>Areas of Interest</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="section-label">02 / MY TOOLKIT</p>
            <h2>
              Skills & <span>technologies.</span>
            </h2>
            <p className="section-subtitle">
              Tools and technologies I use to learn, build, and solve problems.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <p>{skill.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="section-label">03 / SELECTED WORK</p>
            <h2>
              Projects I've <span>built.</span>
            </h2>
            <p className="section-subtitle">
              A selection of projects focused on practical problems and
              technology.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>

                <div className="project-info">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub <ExternalLink size={16} />
                  </a>
                </div>

                <div className="project-arrow">
                  <ArrowUpRight size={25} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <p className="section-label">04 / EXPERIENCE</p>
            <h2>
              Where I've <span>learned.</span>
            </h2>
          </div>

          <div className="experience-list">
            <article className="experience-card">
              <div className="experience-date">JUNE – JULY 2026</div>

              <div>
                <h3>AI/ML Intern</h3>
                <h4>IGNITECH</h4>
                <p>
                  Worked with Python-based machine learning workflows,
                  data preparation, model training and validation, and
                  computer vision tools including YOLO and OpenCV.
                </p>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-date">DEC 2025 – MAR 2026</div>

              <div>
                <h3>Mobile App Testing / QA Intern</h3>
                <h4>Human Quotient Private Limited</h4>
                <p>
                  Performed functional, visual, and regression testing across
                  devices and operating systems. Prepared test cases and
                  reported bugs.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="section-label">05 / CONTACT</p>

          <h2>
            Have an idea?
            <br />
            <span>Let's build something.</span>
          </h2>

          <p>
            I'm open to opportunities, collaborations, and conversations
            about technology.
          </p>

          <a
            className="primary-button"
            href="mailto:karanvishe18@gmail.com"
          >
            Get in Touch <Mail size={18} />
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/KARANVISHE18"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={15} />
            </a>

            <a
              href="https://linkedin.com/in/karan-vishe"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">
          KV<span>.</span>
        </a>

        <p>Designed & built by Karan Vishe © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;

