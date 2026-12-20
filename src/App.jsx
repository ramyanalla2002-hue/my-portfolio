import "./App.css";
import ProjectEnquiry from "./ProjectEnquiry";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Ramya Nalla<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">My Work</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            INDEPENDENT WEB DESIGNER & DEVELOPER
          </p>

          <h1>
            Websites That
            <br />
            Make Your Brand
            <br />
            <span>Stand Out.</span>
          </h1>

          <p className="hero-description">
            I design and develop premium digital experiences
            that combine beautiful visuals, thoughtful
            functionality and responsive design to help
            businesses grow online.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="primary-btn">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Start a Project
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-card">
            <div className="image-text">
              <p>DESIGN. DEVELOP. ELEVATE.</p>
              <h2>
                Digital experiences
                <br />
                with purpose.
              </h2>
            </div>
          </div>

          <div className="floating-text">
            <span>✦</span> CREATIVE DIGITAL SOLUTIONS
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-left">
          <p className="eyebrow">A LITTLE ABOUT ME</p>

          <h2>
            Creative Ideas.
            <br />
            <span>Meaningful Impact.</span>
          </h2>

          <p>
            I'm a Web Designer and Developer passionate
            about creating digital experiences that look
            beautiful and work seamlessly.
          </p>

          <p>
            From visual concepts to responsive development,
            I focus on building websites that communicate
            a brand's identity, connect with its audience
            and create a memorable online presence.
          </p>

          <a href="#contact" className="primary-btn">
            Let's Work Together ↗
          </a>
        </div>

        <div className="about-right">
          <div className="about-card">
            <span>01</span>
            <h3>Creative Vision</h3>
            <p>
              Thoughtful layouts, modern aesthetics
              and attention to detail.
            </p>
          </div>

          <div className="about-card">
            <span>02</span>
            <h3>Modern Technology</h3>
            <p>
              Building responsive experiences using
              React, CSS and JavaScript.
            </p>
          </div>

          <div className="about-card">
            <span>03</span>
            <h3>User Focused</h3>
            <p>
              Simple navigation and seamless experiences
              across different devices.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="services-heading">
          <p className="eyebrow">WHAT I CAN DO FOR YOU</p>

          <h2>
            Digital Solutions
            <br />
            <span>For Growing Businesses.</span>
          </h2>

          <p>
            From a brand-new website to a complete digital
            makeover, I help turn business ideas into
            engaging online experiences.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <span className="service-number">01</span>
            <div className="service-icon">✦</div>
            <h3>Website Design</h3>
            <p>
              Modern, visually engaging website layouts
              that reflect your brand and make a
              memorable first impression.
            </p>
            <a href="#contact">Discuss Your Project ↗</a>
          </div>

          <div className="service-card">
            <span className="service-number">02</span>
            <div className="service-icon">⌘</div>
            <h3>Web Development</h3>
            <p>
              Responsive and functional websites developed
              with modern technologies and clean,
              maintainable code.
            </p>
            <a href="#contact">Discuss Your Project ↗</a>
          </div>

          <div className="service-card">
            <span className="service-number">03</span>
            <div className="service-icon">◈</div>
            <h3>E-commerce Websites</h3>
            <p>
              Professional online store experiences
              designed to showcase products and make
              shopping easier for customers.
            </p>
            <a href="#contact">Discuss Your Project ↗</a>
          </div>

          <div className="service-card">
            <span className="service-number">04</span>
            <div className="service-icon">↗</div>
            <h3>Website Redesign</h3>
            <p>
              Give your existing website a fresh,
              modern look with improved presentation,
              usability and responsiveness.
            </p>
            <a href="#contact">Discuss Your Project ↗</a>
          </div>
        </div>
      </section>

      {/* MY WORK */}
      <section className="work" id="work">
        <div className="work-heading">
          <p className="eyebrow">SELECTED WORK · 01</p>

          <h2>
            Ideas Brought
            <span> To Life.</span>
          </h2>

          <p>
            Exploring the intersection of thoughtful design,
            creative direction and modern web development.
          </p>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img
              src="/space-inlay-project.png"
              alt="Space Inlay architecture and interiors website concept"
            />
          </div>

          <div className="project-info">
            <p className="eyebrow">
              FEATURED PROJECT · 01
            </p>

            <h3>Space Inlay</h3>

            <p>
              Architecture & Interior Design
            </p>

            <p>
              A digital experience created for an architecture
              and interior design brand. The concept focuses
              on presenting elegant spaces, interior design
              solutions and 3D visualisations through a
              refined and visually engaging website.
            </p>

            <div className="project-tags">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Responsive Design</span>
            </div>

            <p>
              <strong>Project Focus</strong>
            </p>

            <p>
              Clean visual presentation, brand storytelling,
              intuitive navigation and a modern digital
              presence.
            </p>

            <a
              href="https://spaceinlay.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Explore Live Website ↗
            </a>
          </div>
        </div>
      </section>

      {/* MY DESIGN APPROACH */}
      <section className="approach" id="approach">
        <div className="approach-heading">
          <p className="eyebrow">HOW I WORK</p>

          <h2>
            From First Idea
            <br />
            <span>To Final Experience.</span>
          </h2>

          <p>
            Every successful website starts with a clear
            plan. Here's how I turn your ideas into a
            thoughtful digital experience.
          </p>
        </div>

        <div className="approach-grid">
          <div className="approach-card">
            <div className="approach-top">
              <span className="approach-number">01</span>
              <span className="approach-symbol">⌕</span>
            </div>

            <h3>Discover</h3>

            <p>
              I understand your business, audience,
              goals and vision to define the right
              direction for your website.
            </p>

            <span className="approach-label">UNDERSTAND THE VISION</span>
          </div>

          <div className="approach-card">
            <div className="approach-top">
              <span className="approach-number">02</span>
              <span className="approach-symbol">✦</span>
            </div>

            <h3>Design</h3>

            <p>
              I create a clean, modern visual experience
              that reflects your brand and makes it
              easy for visitors to explore.
            </p>

            <span className="approach-label">SHAPE THE EXPERIENCE</span>
          </div>

          <div className="approach-card">
            <div className="approach-top">
              <span className="approach-number">03</span>
              <span className="approach-symbol">⌘</span>
            </div>

            <h3>Develop</h3>

            <p>
              I bring the design to life with responsive
              development, thoughtful functionality
              and modern web technologies.
            </p>

            <span className="approach-label">BUILD WITH PURPOSE</span>
          </div>

          <div className="approach-card">
            <div className="approach-top">
              <span className="approach-number">04</span>
              <span className="approach-symbol">↗</span>
            </div>

            <h3>Deliver</h3>

            <p>
              I test the website across screen sizes,
              refine the final details and prepare
              it for launch.
            </p>

            <span className="approach-label">READY FOR THE WORLD</span>
          </div>
        </div>

        <div className="approach-footer">
          <p>GOOD WEBSITES START WITH GOOD THINKING.</p>
          <a href="#contact">Have a project in mind? Let's talk ↗</a>
        </div>
      </section>


      {/* WHY WORK WITH ME */}
      <section className="why-me" id="why-me">

        <div className="why-heading">
          <p className="eyebrow">THE DIFFERENCE</p>

          <h2>
            Why Work
            <br />
            <span>With Me?</span>
          </h2>

          <p>
            Great websites are more than just good looks.
            They need thoughtful planning, reliable
            development and an experience your customers
            will remember.
          </p>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <span className="why-number">01</span>
            <div className="why-icon">✦</div>
            <h3>Thoughtful Design</h3>
            <p>
              Every design decision has a purpose.
              I focus on creating modern layouts that
              reflect your brand identity.
            </p>
          </div>

          <div className="why-card">
            <span className="why-number">02</span>
            <div className="why-icon">⌘</div>
            <h3>Responsive Development</h3>
            <p>
              Your website will be designed to adapt
              across mobile, tablet and desktop screens.
            </p>
          </div>

          <div className="why-card">
            <span className="why-number">03</span>
            <div className="why-icon">↗</div>
            <h3>Clear Communication</h3>
            <p>
              Stay informed throughout the project
              with clear discussions, updates and
              an organised workflow.
            </p>
          </div>

          <div className="why-card">
            <span className="why-number">04</span>
            <div className="why-icon">◈</div>
            <h3>Attention to Detail</h3>
            <p>
              From spacing to navigation, I focus
              on the small details that create a
              polished website experience.
            </p>
          </div>

        </div>

        <div className="why-bottom">
          <h3>
            Your vision deserves
            <span> a thoughtful digital experience.</span>
          </h3>

          <a href="#contact">
            Let's Create Something ↗
          </a>
        </div>

      </section>


      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="contact-content">
          <p className="eyebrow">
            HAVE AN IDEA? LET'S CREATE IT.
          </p>

          <h2>
            Let's Build
            <br />
            Something <span>Great.</span>
          </h2>

          <p className="contact-description">
            Looking for a website that represents your
            business professionally? Let's talk about
            your ideas and create something meaningful
            together.
          </p>

          <div className="contact-buttons">
            <a
              href="mailto:ramyanalla2002@gmail.com"
              className="contact-btn"
            >
              Email Me ↗
            </a>

            <a
              href="https://wa.me/918125937491"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-outline-btn"
            >
              Let's Chat on WhatsApp ↗
            </a>
          </div>
        </div>
      </section>

      <ProjectEnquiry />

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-left">
          <h2>Ramya Nalla<span>.</span></h2>

          <p>
            Designing meaningful digital experiences.
          </p>

          <p>ramyanalla2002@gmail.com</p>
        </div>

        <div className="footer-right">
          <a href="#home">Back to Top ↑</a>
          <p>© 2026 Ramya Nalla. All Rights Reserved.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;