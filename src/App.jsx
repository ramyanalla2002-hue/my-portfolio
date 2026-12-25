
import "./App.css";
import ProjectEnquiry from "./ProjectEnquiry";

const services = [
  {
    number: "01",
    title: "Website Design",
    description:
      "Distinctive layouts and thoughtful visual direction that make your brand memorable.",
    tags: ["UI Design", "Visual Direction"],
    symbol: "✳",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Responsive, fast and functional websites built with modern frontend technology.",
    tags: ["React", "JavaScript", "CSS"],
    symbol: "⌘",
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "A clear, professional online presence that introduces your business and builds trust.",
    tags: ["Brand Presence", "Business"],
    symbol: "↗",
  },
  {
    number: "04",
    title: "Website Redesign",
    description:
      "A fresh visual direction and better structure for websites ready to move forward.",
    tags: ["Redesign", "Responsive"],
    symbol: "◈",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, audience and project goals.",
  },
  {
    number: "02",
    title: "Shape",
    description: "We plan the structure, visual direction and user experience.",
  },
  {
    number: "03",
    title: "Build",
    description: "Your website takes shape with responsive frontend development.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We review, refine and prepare your website to go live.",
  },
];

function App() {
  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          RAMYA<span className="brand-light">NALLA.</span>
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
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="status-dot"></span>
              INDEPENDENT DESIGN & DEVELOPMENT
            </div>

            <p className="hero-overline">
              DIGITAL EXPERIENCES / MADE WITH PURPOSE
            </p>

            <h1>
              Ideas into
              <br />
              <span className="hero-italic">digital</span> experiences.
            </h1>

            <p className="hero-description">
              I design and develop thoughtful websites that help businesses
              express their identity, connect with people and grow online.
            </p>

            <div className="hero-actions">
              <a href="#work" className="button-primary">
                Explore my work <span>↗</span>
              </a>
              <a href="#contact" className="button-secondary">
                Start a project
              </a>
            </div>

            <div className="hero-footnote">
              <span>BASED IN INDIA</span>
              <span>WORKING WORLDWIDE</span>
            </div>
          </div>

          {/* CREATIVE VISUAL */}
          <div className="hero-art">
            <div className="art-topline">
              <span>CREATIVE PRACTICE</span>
              <span>RN / 2026</span>
            </div>

            <div className="art-canvas">
              <div className="art-orbit orbit-one"></div>
              <div className="art-orbit orbit-two"></div>

              <div className="art-core">
                <span className="art-monogram">R.</span>
                <span className="art-core-caption">DESIGN WITH INTENT</span>
              </div>

              <div className="floating-card floating-card-one">
                <span className="floating-card-icon">✳</span>
                <span>Thoughtful<br />Design</span>
              </div>

              <div className="floating-card floating-card-two">
                <span className="mini-code">{"</>"}</span>
                <span>Built for<br />the web</span>
              </div>

              <span className="art-side-note">FORM / FUNCTION / FEELING</span>
              <span className="art-bottom-number">01 — 04</span>
            </div>

            <div className="art-bottomline">
              <span>CREATIVITY MEETS TECHNOLOGY</span>
              <span>↗</span>
            </div>
          </div>
        </section>

        {/* MOVING WORD STRIP */}
        <div className="marquee" aria-label="Design, develop, create, elevate">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div className="marquee-group" key={index}>
                <span>DESIGN</span><i>✳</i>
                <span>DEVELOP</span><i>✳</i>
                <span>CREATE</span><i>✳</i>
                <span>ELEVATE</span><i>✳</i>
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="about section-shell" id="about">
          <div className="section-topline">
            <span>01 / ABOUT</span>
            <span>A LITTLE ABOUT MY APPROACH</span>
          </div>

          <div className="about-grid">
            <div className="about-visual">
              <span className="about-visual-label">THE PERSON BEHIND THE PIXELS</span>
              <div className="about-big-number">01</div>
              <div className="about-stamp">
                <span>RN</span>
                <small>INDEPENDENT<br />CREATIVE PRACTICE</small>
              </div>
            </div>

            <div className="about-content">
              <p className="eyebrow">HELLO, I'M RAMYA</p>
              <h2>
                Good design
                <br />
                <em>has a purpose.</em>
              </h2>

              <p className="about-lead">
                I'm an independent web designer and developer with a passion
                for creating meaningful digital experiences.
              </p>

              <p>
                I bring together thoughtful design and modern frontend
                development to build websites that feel distinctive,
                communicate clearly and work beautifully across devices.
              </p>

              <p>
                Every project starts with understanding your vision. My goal
                is to turn that vision into a polished digital experience
                your business can be proud of.
              </p>

              <a href="#contact" className="text-link">
                Let's create something meaningful <span>↗</span>
              </a>
            </div>
          </div>

          <div className="skills-strip">
            <span className="skills-label">TOOLS & EXPERTISE</span>
            <div className="skill-list">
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
        <section className="services section-shell" id="services">
          <div className="section-topline">
            <span>02 / SERVICES</span>
            <span>WHAT I CAN DO</span>
          </div>

          <div className="section-heading-row">
            <div>
              <p className="eyebrow">DIGITAL SOLUTIONS</p>
              <h2>
                From idea to
                <br />
                <em>online presence.</em>
              </h2>
            </div>

            <p className="section-intro">
              From a brand-new website to a complete digital refresh, I help
              transform business ideas into engaging online experiences.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-symbol">{service.symbol}</span>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-card-bottom">
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="service-card-arrow">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="work section-shell" id="work">
          <div className="section-topline">
            <span>03 / SELECTED WORK</span>
            <span>A PROJECT IN FOCUS</span>
          </div>

          <div className="section-heading-row work-heading">
            <div>
              <p className="eyebrow">FEATURED PROJECT / 001</p>
              <h2>
                Work that
                <br />
                <em>speaks visually.</em>
              </h2>
            </div>

            <p className="section-intro">
              A look at my work combining visual storytelling, considered
              layouts and purposeful website development.
            </p>
          </div>

          <a
            href="https://spaceinlay.in/"
            target="_blank"
            rel="noreferrer"
            className="project-showcase"
          >
            <div className="project-visual">
              <img
                src="/space-inlay-project.png"
                alt="Space Inlay architecture and interior design website concept"
              />
              <span className="project-visual-label">SPACE INLAY / 001</span>
              <span className="project-visual-arrow">↗</span>
              <span className="project-visual-bottom">
                ARCHITECTURE & INTERIOR DESIGN
              </span>
            </div>

            <div className="project-details">
              <div className="project-details-top">
                <span className="project-index">SELECTED PROJECT — 2026</span>
                <span className="project-live-dot">LIVE CONCEPT ↗</span>
              </div>

              <div>
                <p className="eyebrow">01 / WEBSITE CONCEPT</p>
                <h3>
                  Space
                  <br />
                  <em>Inlay.</em>
                </h3>

                <p className="project-description">
                  A website concept focused on refined visual presentation,
                  brand storytelling and intuitive navigation.
                </p>
              </div>

              <div className="project-tech">
                <span>React</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>Responsive Design</span>
              </div>

              <div className="project-visit">
                <span>VIEW PROJECT</span>
                <span>↗</span>
              </div>
            </div>
          </a>

          <p className="project-note">
            * Presented as a website concept and design showcase.
          </p>
        </section>

        {/* PROCESS */}
        <section className="process section-shell" id="process">
          <div className="section-topline">
            <span>04 / THE PROCESS</span>
            <span>HOW WE GET THERE</span>
          </div>

          <div className="process-heading">
            <div>
              <p className="eyebrow">SIMPLE. CLEAR. COLLABORATIVE.</p>
              <h2>
                A good process
                <br />
                <em>makes great work.</em>
              </h2>
            </div>
            <p>
              Clear communication and thoughtful planning at every stage,
              from the first conversation to launch.
            </p>
          </div>

          <div className="process-list">
            {steps.map((step) => (
              <article className="process-row" key={step.number}>
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="process-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-shell" id="contact">
          <div className="section-topline">
            <span>05 / CONTACT</span>
            <span>HAVE SOMETHING IN MIND?</span>
          </div>

          <div className="contact-panel">
            <div className="contact-main">
              <p className="eyebrow">LET'S WORK TOGETHER</p>
              <h2>
                Have an idea?
                <br />
                <em>Let's make it real.</em>
              </h2>
            </div>

            <div className="contact-side">
              <p>
                Have a business, an idea or a website that needs a fresh
                direction? Tell me what you're thinking.
              </p>

              <a href="mailto:ramyanalla2002@gmail.com">
                ramyanalla2002@gmail.com <span>↗</span>
              </a>

              <a
                href="https://wa.me/918125937491"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp <span>↗</span>
              </a>
            </div>

            <div className="contact-decoration">LET'S BUILD SOMETHING GOOD.</div>
          </div>
        </section>

        {/* KEEP EXISTING EMAILJS FORM */}
        <ProjectEnquiry />
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          RAMYA<span className="brand-light">NALLA.</span>
        </a>
        <p>Independent design & development.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <span>© 2026 Ramya Nalla</span>
      </footer>
    </div>
  );
}

export default App;
