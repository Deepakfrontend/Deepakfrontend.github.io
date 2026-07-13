import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Braces,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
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
  MessageCircle,
  PhoneCall,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

const resumeUrl = "/Kumar_Deepak_Resume.pdf";
const githubUrl = "https://github.com/Deepakfrontend";
const linkedinUrl = "https://www.linkedin.com/in/deepakk21ece/";
const avatarUrl = "/deepak-dev-avatar.png";
const emailAddress = "deepakkece21@gmail.com";
const siteUrl = "https://deepakfrontend.github.io/";
const formEndpoint = `https://formsubmit.co/${emailAddress}`;
const contactSuccessUrl = `${siteUrl}#thank-you`;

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
    slug: "skillbuiltco",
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
    slug: "preproute",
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
    slug: "weather-app",
    title: "Weather Web Application",
    eyebrow: "OpenWeatherMap API app",
    description:
      "City-based weather application with real-time data fetching, dynamic search, clean result states, and graceful error handling.",
    tech: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API"],
    github: "https://github.com/Deepakfrontend/weather-app",
    highlight: "Real-time weather data",
  },
  {
    slug: "currency-converter",
    title: "Currency Converter",
    eyebrow: "Exchange-rate API utility",
    description:
      "Browser-based currency conversion tool using live exchange rates from an external API with a simple interaction model.",
    tech: ["HTML", "CSS", "JavaScript", "REST API"],
    github: "https://github.com/Deepakfrontend/Currency-Converter-Web-Application",
    highlight: "Live conversion flow",
  },
  {
    slug: "todo",
    title: "Todo",
    eyebrow: "Task management UI",
    description:
      "Stylish Todo app with add, complete, filter, bulk delete, progress tracking, and dark mode interactions.",
    tech: ["HTML", "CSS", "JavaScript", "DOM"],
    github: "https://github.com/Deepakfrontend/Todo",
    highlight: "DOM interaction practice",
  },
];

const projectDetails = [
  {
    slug: "skillbuiltco",
    title: "Skillbuiltco",
    label: "Project detail page",
    summary:
      "A MERN product foundation for educational video content, admin-managed categories, and secure platform operations.",
    problem: "The platform needed content organization, protected admin actions, and a frontend that could scale beyond a demo.",
    approach:
      "Structured reusable React sections, connected backend-driven content flows, and kept deployment concerns visible from the beginning.",
    result: "A usable learning platform base with live hosting, content management direction, and a clearer path for future product features.",
    highlights: ["Admin-focused workflow", "MongoDB-backed content", "React delivery", "Cloud deployment"],
    links: { live: "https://skillbuiltco-frontend.netlify.app/", code: "https://github.com/Deepakfrontend/skillbuiltco-frontend" },
  },
  {
    slug: "preproute",
    title: "PrepRoute Frontend",
    label: "Project detail page",
    summary:
      "A TypeScript React frontend shaped around maintainable screens, cleaner routing, and deployment-ready structure.",
    problem: "The project needed a frontend that would stay understandable as more pages and product flows were added.",
    approach:
      "Organized the interface with TypeScript-friendly component patterns, route-level thinking, and a production deployment workflow.",
    result: "A live Vercel frontend that is easier to extend with new pages, dashboards, and API-connected experiences.",
    highlights: ["TypeScript frontend", "Vercel deployment", "Route-based structure", "Scalable UI"],
    links: { live: "https://prep-route-frontend.vercel.app", code: "https://github.com/Deepakfrontend/PrepRoute-Frontend" },
  },
  {
    slug: "weather-app",
    title: "Weather Web Application",
    label: "Project detail page",
    summary:
      "A browser weather utility focused on city search, API data states, and simple responsive interaction.",
    problem: "Weather lookups needed to feel fast while handling loading, valid city results, and failed searches clearly.",
    approach:
      "Integrated OpenWeatherMap API calls, dynamic result rendering, responsive layout states, and straightforward error handling.",
    result: "A practical API project that demonstrates fetch logic, real-time data display, and user-friendly feedback.",
    highlights: ["REST API fetch", "Search states", "Responsive UI", "Error handling"],
    links: { code: "https://github.com/Deepakfrontend/weather-app" },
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

const packages = [
  {
    name: "Starter Portfolio",
    price: "From Rs. 1,999",
    timeline: "3-5 days",
    features: ["One-page portfolio", "Responsive design", "Contact section", "GitHub Pages deployment"],
  },
  {
    name: "Business Landing Page",
    price: "From Rs. 3,999",
    timeline: "5-7 days",
    features: ["Hero and service sections", "Lead capture form", "Smooth animations", "SEO-ready structure"],
  },
  {
    name: "React Frontend Sprint",
    price: "From Rs. 6,999",
    timeline: "1-2 weeks",
    features: ["React components", "API integration", "Dashboard or app screens", "Deployment support"],
  },
  {
    name: "MERN Feature Build",
    price: "Custom quote",
    timeline: "Scoped after call",
    features: ["Node and Express APIs", "MongoDB data model", "Auth or CRUD flows", "Cloud deployment guidance"],
  },
];

const caseStudies = [
  {
    title: "Skillbuiltco",
    summary: "A MERN learning platform for categorized educational videos and protected admin operations.",
    challenge: "Create a platform that can manage video content and keep admin actions secure.",
    solution: "Built React screens, connected the Node/Express backend flow, and handled session-token admin access.",
    outcome: "A deployed learning product foundation with content management and cloud hosting.",
    links: { live: "https://skillbuiltco-frontend.netlify.app/", code: "https://github.com/Deepakfrontend/skillbuiltco-frontend" },
  },
  {
    title: "PrepRoute Frontend",
    summary: "A recent TypeScript frontend project focused on structured flows and production deployment.",
    challenge: "Shape a frontend experience that stays maintainable as routes and screens grow.",
    solution: "Used TypeScript and React patterns to organize UI logic, routing, and deployment-ready assets.",
    outcome: "A live Vercel frontend with a cleaner structure for future features.",
    links: { live: "https://prep-route-frontend.vercel.app", code: "https://github.com/Deepakfrontend/PrepRoute-Frontend" },
  },
  {
    title: "Weather Web Application",
    summary: "A city-based weather app using OpenWeatherMap data and responsive browser UI.",
    challenge: "Make weather lookup feel quick, clear, and usable across many city searches.",
    solution: "Integrated fetch-based API calls, dynamic result states, and graceful error handling.",
    outcome: "A practical API project showing real-time data, search, and frontend state handling.",
    links: { code: "https://github.com/Deepakfrontend/weather-app" },
  },
];

const trustNotes = [
  {
    title: "Clear communication",
    quote: "You get scope, progress updates, and practical tradeoffs explained in simple language.",
  },
  {
    title: "Reliable delivery",
    quote: "I focus on responsive layouts, working links, deployable builds, and clean handoff.",
  },
  {
    title: "Client quotes coming soon",
    quote: "Real testimonials will be added here after freelance deliveries are complete.",
  },
];

const faqs = [
  {
    question: "Where do form submissions go?",
    answer:
      "They arrive directly in my email inbox at deepakkece21@gmail.com through FormSubmit. On the first real submission, FormSubmit may send me one confirmation email to activate the address.",
  },
  {
    question: "How can someone request a WhatsApp or phone call?",
    answer:
      "They can choose the WhatsApp/call back option in the form and add their number in the phone field. I will receive that number with the project inquiry email.",
  },
  {
    question: "What do I need before starting a freelance project?",
    answer:
      "A short brief, reference links, required pages or features, preferred timeline, and any content or brand assets you already have.",
  },
  {
    question: "How does payment usually work?",
    answer:
      "For small projects, a simple milestone split works well: an advance to start, then the remaining payment before final handoff or deployment.",
  },
  {
    question: "Do you provide support after delivery?",
    answer:
      "Yes. I can include a short support window for fixes, small content updates, deployment help, and handoff questions.",
  },
  {
    question: "Can you work on only frontend or only backend?",
    answer:
      "Yes. I can take focused frontend work, API integration, MERN features, bug fixes, redesigns, and deployment support.",
  },
];

function ExternalAnchor({
  href,
  children,
  variant = "secondary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <a className={`button-link ${variant}`} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function App() {
  const [showSuccess, setShowSuccess] = useState(() => window.location.hash === "#thank-you");

  useEffect(() => {
    const syncSuccessState = () => setShowSuccess(window.location.hash === "#thank-you");

    syncSuccessState();
    window.addEventListener("hashchange", syncSuccessState);

    return () => window.removeEventListener("hashchange", syncSuccessState);
  }, []);

  useEffect(() => {
    if (!showSuccess) {
      return;
    }

    window.requestAnimationFrame(() => {
      document.getElementById("thank-you")?.scrollIntoView({ block: "start" });
    });
  }, [showSuccess]);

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
          <a href="#faq">FAQ</a>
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
                  Download resume
                </a>
                <a className="button-link secondary" href="#freelance">
                  <PhoneCall size={18} aria-hidden="true" />
                  Project call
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
                  <a className="button-link secondary" href={`#project-${project.slug}`}>
                    <ChevronRight size={17} aria-hidden="true" />
                    Details
                  </a>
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

        <section className="content-section detail-pages-section" aria-labelledby="project-details-title">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Project pages</span>
              <h2 id="project-details-title">Mini case-study pages for selected builds.</h2>
            </div>
            <ExternalAnchor href={`${githubUrl}?tab=repositories`} variant="ghost">
              <Github size={18} aria-hidden="true" />
              More work
            </ExternalAnchor>
          </div>
          <div className="detail-page-stack">
            {projectDetails.map((project, index) => (
              <article className="detail-page-card" id={`project-${project.slug}`} key={project.slug}>
                <div className="detail-page-intro">
                  <span>{project.label} 0{index + 1}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-cloud">
                    {project.highlights.map((highlight) => (
                      <span key={highlight}>{highlight}</span>
                    ))}
                  </div>
                </div>
                <div className="detail-page-points">
                  <div>
                    <ShieldCheck size={19} aria-hidden="true" />
                    <strong>Problem</strong>
                    <p>{project.problem}</p>
                  </div>
                  <div>
                    <Rocket size={19} aria-hidden="true" />
                    <strong>Approach</strong>
                    <p>{project.approach}</p>
                  </div>
                  <div>
                    <CheckCircle2 size={19} aria-hidden="true" />
                    <strong>Result</strong>
                    <p>{project.result}</p>
                  </div>
                </div>
                <div className="project-links detail-actions">
                  <ExternalAnchor href={project.links.code} variant="ghost">
                    <Github size={17} aria-hidden="true" />
                    Code
                  </ExternalAnchor>
                  {project.links.live ? (
                    <ExternalAnchor href={project.links.live} variant="ghost">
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
              <a className="freelance-email whatsapp-cta" href="#freelance">
                <MessageCircle size={18} aria-hidden="true" />
                Request WhatsApp/call back
              </a>
            </div>

            <form className="freelance-form" action={formEndpoint} method="POST">
              <input type="hidden" name="_subject" value="New freelance project inquiry from portfolio" />
              <input type="hidden" name="_next" value={contactSuccessUrl} />
              <input type="hidden" name="_template" value="table" />
              <div className="form-header">
                <MessageSquareText size={22} aria-hidden="true" />
                <div>
                  <strong>Project inquiry</strong>
                  <span>Submissions go directly to my email inbox.</span>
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
                Phone / WhatsApp
                <input name="phone" type="tel" placeholder="+91 98765 43210" />
              </label>
              <label>
                Project type
                <select name="projectType" defaultValue="Portfolio website">
                  <option>Portfolio website</option>
                  <option>Business landing page</option>
                  <option>React frontend</option>
                  <option>MERN web app</option>
                  <option>WhatsApp/call back</option>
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
              <p className="form-note">
                First-time submissions may ask me to confirm the FormSubmit email connection once.
              </p>
            </form>
          </div>
        </section>

        <section
          className={`content-section success-section ${showSuccess ? "is-visible" : ""}`}
          id="thank-you"
          tabIndex={-1}
          aria-hidden={!showSuccess}
          aria-labelledby="thank-you-title"
        >
          <div className="success-panel">
            <div className="success-icon">
              <CheckCircle2 size={26} aria-hidden="true" />
            </div>
            <div>
              <span className="eyebrow">Inquiry sent</span>
              <h2 id="thank-you-title">Thanks, your project inquiry has been sent.</h2>
              <p>
                The details are delivered to my email inbox through FormSubmit. I will review the brief and reply with
                the next steps, timeline, and any questions.
              </p>
            </div>
            <div className="success-actions">
              <a className="button-link primary" href={`mailto:${emailAddress}`}>
                <Mail size={18} aria-hidden="true" />
                Email directly
              </a>
              <a className="button-link ghost" href={resumeUrl} download>
                <Download size={18} aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>
        </section>

        <section className="content-section packages-section" aria-labelledby="packages-title">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Packages</span>
              <h2 id="packages-title">Simple project packages for common freelance needs.</h2>
            </div>
            <a className="button-link ghost" href="#freelance">
              <Send size={18} aria-hidden="true" />
              Request quote
            </a>
          </div>
          <div className="package-grid">
            {packages.map((item) => (
              <article className="package-card" key={item.name}>
                <span>{item.timeline}</span>
                <h3>{item.name}</h3>
                <strong>{item.price}</strong>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section case-study-section" aria-labelledby="case-studies-title">
          <div className="section-heading">
            <span className="eyebrow">Case studies</span>
            <h2 id="case-studies-title">A closer look at selected project decisions.</h2>
          </div>
          <div className="case-study-grid">
            {caseStudies.map((study) => (
              <article className="case-study-card" key={study.title}>
                <div className="case-study-head">
                  <span>{study.title}</span>
                  <p>{study.summary}</p>
                </div>
                <div className="case-study-points">
                  <div>
                    <strong>Challenge</strong>
                    <p>{study.challenge}</p>
                  </div>
                  <div>
                    <strong>Solution</strong>
                    <p>{study.solution}</p>
                  </div>
                  <div>
                    <strong>Outcome</strong>
                    <p>{study.outcome}</p>
                  </div>
                </div>
                <div className="project-links">
                  <ExternalAnchor href={study.links.code} variant="ghost">
                    <Github size={17} aria-hidden="true" />
                    Code
                  </ExternalAnchor>
                  {study.links.live ? (
                    <ExternalAnchor href={study.links.live} variant="ghost">
                      <ExternalLink size={17} aria-hidden="true" />
                      Live
                    </ExternalAnchor>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section testimonials-section" aria-labelledby="testimonials-title">
          <div className="section-heading">
            <span className="eyebrow">Testimonials</span>
            <h2 id="testimonials-title">What clients can expect when working with me.</h2>
          </div>
          <div className="testimonial-grid">
            {trustNotes.map((note) => (
              <article className="testimonial-card" key={note.title}>
                <Sparkles size={20} aria-hidden="true" />
                <p>{note.quote}</p>
                <strong>{note.title}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2 id="faq-title">Common questions before starting a project.</h2>
            </div>
            <a className="button-link ghost" href="#freelance">
              <CalendarClock size={18} aria-hidden="true" />
              Start inquiry
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <details className="faq-item" key={item.question} open={index === 0}>
                <summary>
                  <span>{item.question}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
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
            <a className="button-link primary" href="#freelance">
              <PhoneCall size={18} aria-hidden="true" />
              Request call
            </a>
            <a className="button-link ghost" href={resumeUrl} download>
              <Download size={18} aria-hidden="true" />
              Resume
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
