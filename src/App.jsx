
import "./App.css";
import ProjectEnquiry from "./ProjectEnquiry";

const services = [
  {
    number: "01",
    title: "Website Design",
    description:
      "Thoughtful layouts and refined visual experiences that bring your brand to life.",
    tags: "UI Design · Visual Direction",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Responsive, functional websites built with modern frontend technologies.",
    tags: "React · JavaScript · CSS",
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "A professional online presence that introduces your business and builds trust.",
    tags: "Business · Brand Presence",
  },
  {
    number: "04",
    title: "Website Redesign",
    description:
      "A considered refresh that improves your website's look, structure and experience.",
    tags: "Redesign · Responsive",
  },
];

const steps = [
  ["01", "Discover", "Understanding your business, goals and audience."],
  ["02", "Design", "Planning the structure and visual direction."],
  ["03", "Develop", "Building a responsive and functional website."],
  ["04", "Deliver", "Reviewing, refining and preparing your website for launch."],
];

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          RAMYA NALLA<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
        </nav>

        <a href="#contact" className="nav-cta">
          Let's Talk <span>↗</span>
        </a>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">INDEPENDENT WEB DESIGNER & DEVELOPER</p>

          <h1>
            Thoughtful websites.
            <br />
            <span>Lasting impressions.</span>
          </h1>

          <p className="hero-description">
            I create elegant, purposeful websites that help businesses
            communicate their value, connect with people and grow online.
          </p>

          <div className="hero-actions">
            <a href="#work" className="button-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="button-text">
              Start a Project ↗
            </a>
          </div>

          <div className="hero-bottom">
            <span>Based in India</span>
            <span>Available for select projects</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span>DESIGN / DEVELOPMENT</span>
            <span>2026</span>
          </div>

          <div className="visual-center">
            <div className="visual-monogram">
              <span>R</span>
              <i>N</i>
            </div>

            <p>FORM MEETS FUNCTION.</p>
            <p>DESIGN MEETS PURPOSE.</p>
            <p>IDEAS BECOME EXPERIENCES.</p>
          </div>

          <div className="visual-bottom">
            <span>INDEPENDENT CREATIVE PRACTICE</span>
            <span>↗</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-strip">
        <span>THOUGHTFULLY DESIGNED</span>
        <span className="intro-divider">✳</span>
        <span>INTENTIONALLY BUILT</span>
        <span className="intro-divider">✳</span>
        <span>MADE TO MATTER</span>
      </section>

      {/* ABOUT */}
      <section className="about section-padding" id="about">
        <div className="section-label">
          <span>01 / ABOUT</span>
          <span>GET TO KNOW ME</span>
        </div>

        <div className="about-layout">
          <div className="about-heading">
            <p className="eyebrow">A LITTLE ABOUT MY APPROACH</p>
            <h2>
              Good design
              <br />
              <em>has a purpose.</em>
            </h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              Hello, I'm Ramya — an independent web designer and developer
              with a passion for creating meaningful digital experiences.
            </p>

            <p>
              I bring together thoughtful design and modern frontend
              development to build websites that feel distinctive,
              communicate clearly and work beautifully across devices.
            </p>

            <p>
              Every project starts with understanding your vision.
              My goal is to turn that vision into a polished digital
              experience your business can be proud of.
            </p>

            <a href="#contact" className="text-link">
              Let's create something meaningful ↗
            </a>
          </div>
        </div>

        <div className="toolkit">
          <p className="eyebrow">TOOLS & EXPERTISE</p>
          <div className="toolkit-items">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML & CSS</span>
            <span>Responsive Design</span>
            <span>UI Design</span>
            <span>Frontend Development</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section-padding" id="services">
        <div className="section-label">
          <span>02 / SERVICES</span>
          <span>HOW I CAN HELP</span>
        </div>

        <div className="services-heading">
          <div>
            <p className="eyebrow">DIGITAL SOLUTIONS</p>
            <h2>
              Considered design.
              <br />
              <em>Thoughtful execution.</em>
            </h2>
          </div>

          <p>
            From a brand-new website to a complete digital refresh,
            I help transform business ideas into engaging online experiences.
          </p>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>

              <div className="service-main">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <span className="service-tags">{service.tags}</span>
              <span className="service-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="work section-padding" id="work">
        <div className="section-label">
          <span>03 / SELECTED WORK</span>
          <span>A PROJECT IN FOCUS</span>
        </div>

        <div className="work-heading">
          <div>
            <p className="eyebrow">FEATURED PROJECT</p>
            <h2>
              Ideas, shaped
              <br />
              <em>into experiences.</em>
            </h2>
          </div>

          <p>
            A look at my work combining visual storytelling,
            considered layouts and purposeful website development.
          </p>
        </div>

        <a
          href="https://spaceinlay.in/"
          target="_blank"
          rel="noreferrer"
          className="project-card"
        >
          <div className="project-image">
            <img
              src="/space-inlay-project.png"
              alt="Space Inlay website design concept"
            />
            <span className="project-image-label">01 / FEATURED PROJECT</span>
            <span className="project-image-arrow">↗</span>
          </div>

          <div className="project-info">
            <div>
              <p className="eyebrow">ARCHITECTURE & INTERIOR DESIGN</p>
              <h3>Space Inlay</h3>
              <p className="project-description">
                A website concept focused on refined visual presentation,
                brand storytelling and intuitive navigation.
              </p>
            </div>

            <div className="project-meta">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Responsive Design</span>
            </div>
          </div>
        </a>

        <p className="project-note">
          * Presented as a website concept and design showcase.
        </p>
      </section>

      {/* PROCESS */}
      <section className="process section-padding" id="process">
        <div className="section-label">
          <span>04 / THE PROCESS</span>
          <span>FROM FIRST IDEA TO FINAL WEBSITE</span>
        </div>

        <div className="process-heading">
          <p className="eyebrow">A CLEAR, COLLABORATIVE APPROACH</p>
          <h2>
            Every detail,
            <br />
            <em>with intention.</em>
          </h2>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <article className="process-card" key={step[0]}>
              <span>{step[0]}</span>
              <h3>{step[1]}</h3>
              <p>{step[2]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section-padding" id="contact">
        <div className="section-label">
          <span>05 / CONTACT</span>
          <span>HAVE SOMETHING IN MIND?</span>
        </div>

        <div className="contact-layout">
          <div>
            <p className="eyebrow">LET'S WORK TOGETHER</p>
            <h2>
              Your next idea
              <br />
              <em>starts here.</em>
            </h2>
          </div>

          <div className="contact-details">
            <p>
              Have a business, an idea or a website that needs a fresh
              direction? Tell me what you're thinking.
            </p>

            <a href="mailto:ramyanalla2002@gmail.com">
              ramyanalla2002@gmail.com ↗
            </a>

            <a
              href="https://wa.me/918125937491"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp ↗
            </a>
          </div>
        </div>
      </section>

      {/* EXISTING ENQUIRY FORM */}
      <ProjectEnquiry />

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          RAMYA NALLA<span>.</span>
        </a>

        <p>Designed with intention. Built with purpose.</p>

        <span>© 2026 Ramya Nalla</span>
      </footer>
    </div>
  );
}

export default App;
