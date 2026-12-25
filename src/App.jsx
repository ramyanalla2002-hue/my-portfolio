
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
    <main className="portfolio">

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
        <div className="hero-topline">
          <span>INDEPENDENT DESIGN & DEVELOPMENT</span>
          <span>PORTFOLIO — 2026</span>
        </div>

        <div className="hero-grid">
          <div className="hero-main">
            <p className="eyebrow">
              DIGITAL EXPERIENCES / MADE WITH PURPOSE
            </p>

            <h1>
              Design that
              <br />
              <span>moves</span> business
              <br />
              forward<span className="red-dot">.</span>
            </h1>

            <div className="hero-bottom">
              <p>
                I create thoughtful websites that bring clarity to your
                brand and turn ideas into meaningful digital experiences.
              </p>

              <div className="hero-actions">
                <a href="#work" className="button-primary">
                  Explore Work <span>↗</span>
                </a>
                <a href="#contact" className="button-text">
                  Start a project
                </a>
              </div>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-art">
              <div className="art-label art-label-top">
                <span>CREATIVE PRACTICE</span>
                <span>01 — 04</span>
              </div>

              <div className="art-grid">
                <div className="art-block art-block-one">R</div>
                <div className="art-block art-block-two">
                  <span>DESIGN</span>
                  <span>WITH</span>
                  <span>INTENT.</span>
                </div>
                <div className="art-block art-block-three">
                  <span>WEB</span>
                  <span>DESIGN</span>
                  <span>& CODE</span>
                </div>
                <div className="art-block art-block-four">↗</div>
              </div>

              <div className="art-label art-label-bottom">
                <span>THOUGHTFUL BY DESIGN</span>
                <span>INDIA / WORLDWIDE</span>
              </div>
            </div>

            <div className="hero-caption">
              <span>01 / A DIFFERENT WAY TO THINK ABOUT WEBSITES</span>
              <span>SCROLL TO EXPLORE ↓</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <span>STRATEGY</span>
        <span className="intro-symbol">✳</span>
        <span>DESIGN</span>
        <span className="intro-symbol">✳</span>
        <span>DEVELOPMENT</span>
        <span className="intro-symbol">✳</span>
        <span>DETAIL</span>
      </section>

      {/* ABOUT */}
      <section className="about section-padding" id="about">
        <div className="section-label">
          <span>01 — ABOUT</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>

        <div className="about-grid">
          <div className="about-index">
            <span className="giant-number">01</span>
            <span className="index-caption">THE PERSON<br />BEHIND THE PIXELS</span>
          </div>

          <div className="about-main">
            <p className="eyebrow">HELLO, I'M RAMYA</p>
            <h2>
              Good websites
              <br />
              are built on
              <em> good thinking.</em>
            </h2>

            <div className="about-copy">
              <p className="about-lead">
                I'm an independent web designer and developer with a
                passion for creating meaningful digital experiences.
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
                Let's create something meaningful <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="expertise">
          <span className="expertise-label">TOOLS & EXPERTISE</span>
          <div className="expertise-list">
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
          <span>02 — SERVICES</span>
          <span>WHAT I CAN DO</span>
        </div>

        <div className="services-intro">
          <div>
            <p className="eyebrow">DIGITAL SOLUTIONS</p>
            <h2>
              From idea
              <br />
              <em>to online presence.</em>
            </h2>
          </div>

          <p className="services-intro-copy">
            From a brand-new website to a complete digital refresh,
            I help transform business ideas into engaging online experiences.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article
              className={`service-item service-item-${index + 1}`}
              key={service.number}
            >
              <div className="service-top">
                <span>{service.number}</span>
                <span className="service-arrow">↗</span>
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <span className="service-tags">{service.tags}</span>
            </article>
          ))}
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="work section-padding" id="work">
        <div className="section-label">
          <span>03 — SELECTED WORK</span>
          <span>ONE PROJECT IN FOCUS</span>
        </div>

        <div className="work-heading">
          <div>
            <p className="eyebrow">FEATURED PROJECT / 001</p>
            <h2>
              Work that
              <br />
              <em>speaks visually.</em>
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
          className="project-feature"
        >
          <div className="project-image">
            <img
              src="/space-inlay-project.png"
              alt="Space Inlay website design concept"
            />
            <span className="project-image-label">SPACE INLAY / 001</span>
            <span className="project-image-arrow">↗</span>
          </div>

          <div className="project-details">
            <div className="project-details-top">
              <span>ARCHITECTURE & INTERIOR DESIGN</span>
              <span>2026</span>
            </div>

            <h3>Space<br /><em>Inlay.</em></h3>

            <p className="project-description">
              A website concept focused on refined visual presentation,
              brand storytelling and intuitive navigation.
            </p>

            <div className="project-meta">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Responsive Design</span>
            </div>

            <div className="project-visit">
              <span>VISIT PROJECT</span>
              <span>↗</span>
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
          <span>04 — THE PROCESS</span>
          <span>HOW WE GET THERE</span>
        </div>

        <div className="process-intro">
          <p className="eyebrow">SIMPLE. CLEAR. COLLABORATIVE.</p>
          <h2>
            A good process
            <br />
            makes <em>great work.</em>
          </h2>
        </div>

        <div className="process-list">
          {steps.map((step) => (
            <article className="process-row" key={step[0]}>
              <span className="process-number">{step[0]}</span>
              <h3>{step[1]}</h3>
              <p>{step[2]}</p>
              <span className="process-plus">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section-padding" id="contact">
        <div className="section-label">
          <span>05 — CONTACT</span>
          <span>HAVE SOMETHING IN MIND?</span>
        </div>

        <div className="contact-grid">
          <div className="contact-heading">
            <p className="eyebrow">LET'S WORK TOGETHER</p>
            <h2>
              Have an idea?
              <br />
              <em>Let's make it real.</em>
            </h2>
            <span className="contact-mark">↘</span>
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

      {/* EXISTING EMAILJS FORM — DO NOT REMOVE */}
      <ProjectEnquiry />

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          RAMYA NALLA<span>.</span>
        </a>

        <p>Independent design & development.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>

        <span>© 2026 Ramya Nalla</span>
      </footer>

    </main>
  );
}

export default App;
