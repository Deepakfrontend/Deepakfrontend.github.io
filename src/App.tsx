import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Braces,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  MessageSquareText,
  Rocket,
  Send,
  Server,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

const resumeUrl = "/Kumar_Deepak_Resume.pdf";
const githubUrl = "https://github.com/Deepakfrontend";
const linkedinUrl = "https://www.linkedin.com/in/deepakk21ece/";
const avatarUrl = "/deepak-dev-avatar.png";
const emailAddress = "deepakkece21@gmail.com";

const techRail = ["React", "TypeScript", "Node.js", "MongoDB", "REST APIs", "CI/CD", "JavaScript", "Express"];

const stats = [
  { label: "Public repositories", value: "21" },
  { label: "NSIT graduate", value: "2021" },
  { label: "Primary stack", value: "MERN" },
  { label: "Location", value: "Delhi" },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "ReactJS", "Responsive UI", "Fetch API"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "Session token auth", "Data validation"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "DBMS", "Indexing", "Schema design"],
  },
  {
    title: "Tools",
    icon: TerminalSquare,
    skills: ["Git", "GitHub", "VS Code", "CI/CD", "Vercel", "Heroku", "Netlify"],
  },
];

const projects = [
  {
    title: "Skillbuiltco",
    eyebrow: "MERN video learning platform",
    description:
      "Full-stack learning platform for categorized educational videos with protected admin operations, deployment setup, and database-backed content management.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Session Auth"],
    github: "https://github.com/Deepakfrontend/skillbuiltco-frontend",
    live: "https://skillbuiltco-frontend.netlify.app/",
    highlight: "Secure admin management",
  },
  {
    title: "PrepRoute Frontend",
    eyebrow: "TypeScript frontend",
    description:
      "Recent TypeScript frontend project focused on structured UI delivery, route-based user flow, and production deployment on Vercel.",
    tech: ["TypeScript", "React", "Vercel"],
    github: "https://github.com/Deepakfrontend/PrepRoute-Frontend",
    live: "https://prep-route-frontend.vercel.app",
    highlight: "Updated in 2026",
  },
  {
    title: "Weather Web Application",
    eyebrow: "OpenWeatherMap API app",
    description:
      "City-based weather application with real-time data fetching, dynamic search, clean result states, and graceful error handling.",
    tech: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API"],
    github: "https://github.com/Deepakfrontend/weather-app",
    highlight: "Real-time weather data",
  },
  {
    title: "Currency Converter",
    eyebrow: "Exchange-rate API utility",
    description:
      "Browser-based currency conversion tool using live exchange rates from an external API with a simple interaction model.",
    tech: ["HTML", "CSS", "JavaScript", "REST API"],
    github: "https://github.com/Deepakfrontend/Currency-Converter-Web-Application",
    highlight: "Live conversion flow",
  },
  {
    title: "Todo",
    eyebrow: "Task management UI",
    description:
      "Stylish Todo app with add, complete, filter, bulk delete, progress tracking, and dark mode interactions.",
    tech: ["HTML", "CSS", "JavaScript", "DOM"],
    github: "https://github.com/Deepakfrontend/Todo",
    highlight: "DOM interaction practice",
  },
];

const experience = [
  {
    role: "Virtual Software Engineering Intern",
    company: "JPMorgan Chase & Co. - Forage Program",
    period: "June 2020",
    details: [
      "Set up the local development environment and fixed repository setup issues.",
      "Integrated JPMorgan's Perspective Library to visualize live market data.",
      "Worked on data streaming, real-time graph rendering, and robust error handling.",
    ],
  },
];

const education = [
  {
    school: "Netaji Subhas Institute of Technology",
    detail: "Bachelor in Engineering, Electronics and Communication Engineering",
    period: "2017 - 2021",
  },
  {
    school: "GD Goenka Public School",
    detail: "Senior Secondary, PCMCs",
    period: "2014 - 2015",
  },
];

const certifications = [
  "Full Stack Development with React & Node JS - GeeksforGeeks, June 2025",
  "TCS NQT - Foundation 71.09%, Advanced 73.80%, June 2023",
  "SQL Advanced Skills Certification - HackerRank, September 2020",
];

const freelanceServices = [
  {
    title: "Portfolio and landing pages",
    detail: "Responsive, animated pages for personal brands, products, and services.",
  },
  {
    title: "React frontend builds",
    detail: "Clean interfaces, reusable components, API integration, and deployment support.",
  },
  {
    title: "MERN project work",
    detail: "Full-stack features with Node.js, Express, MongoDB, authentication, and REST APIs.",
  },
];

function handleContactSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") || "").trim();
  const senderEmail = String(formData.get("email") || "").trim();
  const projectType = String(formData.get("projectType") || "").trim();
  const budget = String(formData.get("budget") || "").trim();
  const message = String(formData.get("message") || "").trim();

  const subject = encodeURIComponent(`Freelance project inquiry from ${name || "portfolio visitor"}`);
  const body = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      `Project type: ${projectType}`,
      `Budget/timeline: ${budget}`,
      "",
      "Project details:",
      message,
    ].join("\n"),
  );

  window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
}

function ExternalAnchor({
  href,
  children,
  variant = "secondary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <a className={`button-link ${variant}`} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Deepak Kumar home">
          <span>DK</span>
          <div>
            <strong>Deepak Kumar</strong>
            <small>MERN Developer</small>
          </div>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#freelance">Freelance</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-copy">
              <div className="hero-pills" aria-label="Profile highlights">
                <span className="eyebrow">Full Stack Web Developer</span>
                <span>
                  <Rocket size={15} aria-hidden="true" />
                  Building with MERN
                </span>
              </div>
              <h1 id="hero-title">Deepak Kumar</h1>
              <div className="animated-role" aria-label="Developer specialties">
                <span>React interfaces</span>
                <span>REST API flows</span>
                <span>Cloud-ready apps</span>
              </div>
              <p>
                Detail-oriented developer building responsive, scalable, and user-focused web applications with
                JavaScript, ReactJS, Node.js, MongoDB, and REST APIs.
              </p>
              <div className="hero-actions" aria-label="Profile actions">
                <a className="button-link primary" href={resumeUrl} download>
                  <Download size={18} aria-hidden="true" />
                  Resume
                </a>
                <ExternalAnchor href={githubUrl}>
                  <Github size={18} aria-hidden="true" />
                  GitHub
                </ExternalAnchor>
                <ExternalAnchor href={linkedinUrl} variant="ghost">
                  <Linkedin size={18} aria-hidden="true" />
                  LinkedIn
                </ExternalAnchor>
              </div>
              <div className="mini-terminal" aria-label="Developer stack snapshot">
                <div>
                  <span />
                  <span />
                  <span />
                </div>
                <code>const stack = ["React", "Node", "MongoDB"];</code>
              </div>
            </div>

            <div className="hero-visual" aria-label="Animated developer illustration">
              <div className="floating-card code-card">
                <Braces size={18} aria-hidden="true" />
                <span>API ready</span>
              </div>
              <div className="hero-portrait">
                <img src={avatarUrl} alt="Animated developer avatar illustration" />
                <span className="tech-chip chip-one">React</span>
                <span className="tech-chip chip-two">Node</span>
                <span className="tech-chip chip-three">MongoDB</span>
                <div className="availability">
                  <MapPin size={17} aria-hidden="true" />
                  Delhi, India
                </div>
              </div>
              <div className="floating-card deploy-card">
                <Cpu size={18} aria-hidden="true" />
                <div>
                  <strong>21 repos</strong>
                  <span>public work</span>
                </div>
              </div>
            </div>
          </div>

          <div className="stat-row" aria-label="Portfolio highlights">
            {stats.map((item) => (
              <div className="stat-item" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="tech-marquee" aria-label="Technology stack">
          <div className="marquee-track">
            {[...techRail, ...techRail].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </section>

        <section className="intro-section" aria-labelledby="about-title">
          <div className="section-heading">
            <span className="eyebrow">Profile</span>
            <h2 id="about-title">Frontend polish with full-stack fundamentals.</h2>
          </div>
          <div className="intro-grid">
            <p>
              I am a B.Tech graduate from NSIT Delhi with a strong interest in frontend and full-stack web development.
              My work centers on practical product flows: API integration, session-based admin access, responsive layouts,
              database-backed content, and cloud deployment.
            </p>
            <div className="focus-list" aria-label="Current focus areas">
              <span>
                <CheckCircle2 size={18} aria-hidden="true" />
                MERN stack applications
              </span>
              <span>
                <CheckCircle2 size={18} aria-hidden="true" />
                REST API integration
              </span>
              <span>
                <CheckCircle2 size={18} aria-hidden="true" />
                Data structures and algorithms
              </span>
            </div>
          </div>
        </section>

        <section className="content-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <span className="eyebrow">Skills</span>
            <h2 id="skills-title">Core stack</h2>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <div className="card-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{group.title}</h3>
                  <div className="tag-cloud">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section project-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 id="projects-title">Projects with shipped interfaces and API work.</h2>
            </div>
            <ExternalAnchor href={`${githubUrl}?tab=repositories`} variant="ghost">
              <Github size={18} aria-hidden="true" />
              All repositories
            </ExternalAnchor>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card ${index === 0 ? "featured" : ""}`} key={project.title}>
                <div className="project-topline">
                  <span>{project.eyebrow}</span>
                  <strong>{project.highlight}</strong>
                </div>
                <div className="project-number">0{index + 1}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-cloud">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <ExternalAnchor href={project.github} variant="ghost">
                    <Github size={17} aria-hidden="true" />
                    Code
                  </ExternalAnchor>
                  {project.live ? (
                    <ExternalAnchor href={project.live} variant="ghost">
                      <ExternalLink size={17} aria-hidden="true" />
                      Live
                    </ExternalAnchor>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section freelance-section" id="freelance" aria-labelledby="freelance-title">
          <div className="freelance-panel">
            <div className="freelance-copy">
              <span className="eyebrow">Freelance</span>
              <h2 id="freelance-title">Available for freelance web projects.</h2>
              <p>
                I take on focused freelance work for founders, students, small businesses, and professionals who need a
                polished website, React frontend, or MERN feature built with care.
              </p>
              <div className="freelance-services" aria-label="Freelance services">
                {freelanceServices.map((service) => (
                  <article key={service.title}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
              <a className="freelance-email" href={`mailto:${emailAddress}`}>
                <Mail size={18} aria-hidden="true" />
                {emailAddress}
              </a>
            </div>

            <form className="freelance-form" onSubmit={handleContactSubmit}>
              <div className="form-header">
                <MessageSquareText size={22} aria-hidden="true" />
                <div>
                  <strong>Project inquiry</strong>
                  <span>Share the basics and send it as an email.</span>
                </div>
              </div>
              <label>
                Name
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="you@example.com" required />
              </label>
              <label>
                Project type
                <select name="projectType" defaultValue="Portfolio website">
                  <option>Portfolio website</option>
                  <option>Business landing page</option>
                  <option>React frontend</option>
                  <option>MERN web app</option>
                  <option>Bug fix or redesign</option>
                </select>
              </label>
              <label>
                Budget or timeline
                <input name="budget" type="text" placeholder="Example: 1 week, fixed budget" />
              </label>
              <label className="full-field">
                Project details
                <textarea name="message" placeholder="Tell me what you want to build..." required />
              </label>
              <button className="button-link primary" type="submit">
                <Send size={18} aria-hidden="true" />
                Send inquiry
              </button>
            </form>
          </div>
        </section>

        <section className="content-section timeline-section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <span className="eyebrow">Background</span>
            <h2 id="experience-title">Experience and education</h2>
          </div>

          <div className="timeline-grid">
            <div className="timeline-column">
              <div className="timeline-head">
                <BriefcaseBusiness size={22} aria-hidden="true" />
                <h3>Experience</h3>
              </div>
              {experience.map((item) => (
                <article className="timeline-card" key={item.role}>
                  <span>{item.period}</span>
                  <h4>{item.role}</h4>
                  <strong>{item.company}</strong>
                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="timeline-column">
              <div className="timeline-head">
                <GraduationCap size={22} aria-hidden="true" />
                <h3>Education</h3>
              </div>
              {education.map((item) => (
                <article className="timeline-card compact" key={item.school}>
                  <span>{item.period}</span>
                  <h4>{item.school}</h4>
                  <strong>{item.detail}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section certification-section" aria-labelledby="certifications-title">
          <div className="section-heading">
            <span className="eyebrow">Certifications</span>
            <h2 id="certifications-title">Recent learning signals</h2>
          </div>
          <div className="cert-grid">
            {certifications.map((certification) => (
              <article className="cert-card" key={certification}>
                <Award size={22} aria-hidden="true" />
                <span>{certification}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 id="contact-title">Ready for frontend and full-stack roles.</h2>
            <p>
              Open to opportunities where React, JavaScript, APIs, and clean implementation matter. The resume download
              includes the complete profile and certification links. I am also available for freelance websites,
              frontend builds, and MERN project work.
            </p>
          </div>
          <div className="contact-actions">
            <a className="contact-link" href={`mailto:${emailAddress}`}>
              <Mail size={19} aria-hidden="true" />
              {emailAddress}
            </a>
            <ExternalAnchor href={linkedinUrl}>
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </ExternalAnchor>
            <ExternalAnchor href={githubUrl}>
              <ArrowUpRight size={18} aria-hidden="true" />
              GitHub profile
            </ExternalAnchor>
          </div>
        </section>
      </main>

      <footer>
        <span>
          <Sparkles size={16} aria-hidden="true" />
          Built for Deepak Kumar
        </span>
        <a href={resumeUrl} download>
          <BookOpen size={16} aria-hidden="true" />
          Download resume
        </a>
      </footer>
    </div>
  );
}
