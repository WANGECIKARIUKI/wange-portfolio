import { useState } from "react"
import "./App.css"

const audiences = [
  {
    number: "01",
    title: "Businesses building an online presence",
    description:
      "A clear, professional website that explains your offer and gives customers an easy way to get in touch.",
  },
  {
    number: "02",
    title: "People bringing a digital idea to life",
    description:
      "A landing page or web application to turn an early idea into something people can explore and use.",
  },
  {
    number: "03",
    title: "Teams improving an existing website",
    description:
      "A more useful structure, responsive layouts and improvements to the experience customers already have.",
  },
]

const services = [
  {
    number: "01",
    title: "Website design & development",
    description:
      "Responsive websites built around your business, your audience and the action you want visitors to take.",
    detail: "Business websites · Landing pages",
  },
  {
    number: "02",
    title: "Web applications",
    description:
      "Interactive tools and platforms that support real tasks, with clear interfaces and practical functionality.",
    detail: "Dashboards · Booking flows · Custom tools",
  },
  {
    number: "03",
    title: "Website improvements",
    description:
      "A considered redesign to improve navigation, presentation and usability across screen sizes.",
    detail: "Redesigns · Mobile responsiveness · UI improvements",
  },
  {
    number: "04",
    title: "Ongoing website support",
    description:
      "Practical updates to help keep your website usable, maintainable and ready to grow with your needs.",
    detail: "Maintenance · Performance · On-page SEO foundations",
  },
]

const processSteps = [
  {
    number: "01",
    title: "Understand the goal",
    description:
      "We discuss the people the website needs to serve, what it should help them do and what success looks like.",
  },
  {
    number: "02",
    title: "Plan the experience",
    description:
      "I organise the content, key pages and user journey before moving into the build.",
  },
  {
    number: "03",
    title: "Build and test",
    description:
      "I develop the agreed features and check the experience across screen sizes and common user flows.",
  },
  {
    number: "04",
    title: "Prepare for launch",
    description:
      "We review the result, make agreed refinements and prepare the site for handover or launch.",
  },
]

const upcomingProjects = [
  {
    number: "02",
    category: "DIGITAL PRODUCT · PLANNED",
    title: "Digital invitations",
    description:
      "A platform for creating personalised digital invitations, sharing one guest link and managing RSVPs without requiring guests to create accounts.",
    accent: "invitation-art",
    mark: "✳",
  },
  {
    number: "03",
    category: "SERVICE PLATFORM · PLANNED",
    title: "Errands platform",
    description:
      "A service for arranging everyday tasks and deliveries, with clearer coordination between customers and service providers.",
    accent: "errands-art",
    mark: "↗",
  },
  {
    number: "04",
    category: "COMMUNITY WEBSITE · PLANNED",
    title: "Church website",
    description:
      "A central place for sermons, events, contributions, project updates and information for the church community.",
    accent: "church-art",
    mark: "⌂",
  },
]

const technologies = [
  { name: "React", icon: "react" },
  { name: "JavaScript", icon: "javascript" },
  { name: "HTML & CSS", icon: "html-css" },
  { name: "Python / Flask", icon: "python" },
  { name: "MySQL", icon: "mysql" },
  { name: "SQLAlchemy", icon: "sqlalchemy" },
]

function TechnologyIcon({ type }) {
  if (type === "react") {
    return (
      <svg className="technology-icon icon-react" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        <ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="currentColor" strokeWidth="1.8" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="currentColor" strokeWidth="1.8" transform="rotate(120 16 16)" />
      </svg>
    )
  }

  if (type === "javascript") {
    return (
      <svg className="technology-icon icon-javascript" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="4" fill="currentColor" />
        <text x="16" y="22" textAnchor="middle" fill="#17243B" fontSize="12" fontWeight="900" letterSpacing="-1">JS</text>
      </svg>
    )
  }

  if (type === "html-css") {
    return (
      <svg className="technology-icon icon-html-css" viewBox="0 0 36 32" aria-hidden="true">
        <path d="M2 2h15l-1.5 25L9.5 30 3.5 27 2 2Z" fill="#E34F26" />
        <path d="M19 2h15l-1.5 25L26.5 30l-6-3L19 2Z" fill="#1572B6" />
        <path d="M5.5 7h8l-.3 3H8.7l.2 2h4.1l-.5 7.4-3.2 1.5-3.1-1.5-.2-2.3h3l.1.5.3.1.3-.1.1-2.7H6.1L5.5 7Z" fill="#fff" />
        <path d="M22.5 7h8l-.3 3h-4.7l.2 2h4.1l-.5 7.4-3.2 1.5-3.1-1.5-.2-2.3h3l.1.5.3.1.3-.1.1-2.7h-3.7l-.4-7.9Z" fill="#fff" />
      </svg>
    )
  }

  if (type === "python") {
    return (
      <svg className="technology-icon icon-python" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M15.8 2.5c-6 0-6.4 2.6-6.4 5.1v3.3h7.3v2H6.4C3.5 12.9 2 15.1 2 18.3c0 3.7 1.9 5.8 5.4 5.8h3v-3.6c0-3.1 2.6-5.5 5.7-5.5h5c2.6 0 4.8-2.2 4.8-4.8V7.6c0-3.5-2.9-5.1-10.1-5.1Zm-2.7 3.1a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z" fill="#3776AB" />
        <path d="M16.2 29.5c6 0 6.4-2.6 6.4-5.1v-3.3h-7.3v-2h10.3c2.9 0 4.4-2.2 4.4-5.4 0-3.7-1.9-5.8-5.4-5.8h-3v3.6c0 3.1-2.6 5.5-5.7 5.5h-5c-2.6 0-4.8 2.2-4.8 4.8v2.6c0 3.5 2.9 5.1 10.1 5.1Zm2.7-3.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z" fill="#FFD43B" />
      </svg>
    )
  }

  if (type === "mysql") {
    return (
      <svg className="technology-icon icon-mysql" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 8.5C5 6.6 10 5 16 5s11 1.6 11 3.5S22 12 16 12 5 10.4 5 8.5Z" fill="currentColor" />
        <path d="M5 8.5v7c0 1.9 5 3.5 11 3.5s11-1.6 11-3.5v-7c0 1.9-5 3.5-11 3.5S5 10.4 5 8.5Z" fill="currentColor" opacity=".76" />
        <path d="M5 15.5v7C5 24.4 10 26 16 26s11-1.6 11-3.5v-7c0 1.9-5 3.5-11 3.5S5 17.4 5 15.5Z" fill="currentColor" opacity=".52" />
      </svg>
    )
  }

  return (
    <svg className="technology-icon icon-sqlalchemy" viewBox="0 0 32 32" aria-hidden="true">
      <path d="m16 3 12 6-12 6L4 9l12-6Z" fill="currentColor" />
      <path d="m4 14 12 6 12-6M4 19l12 6 12-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg className="arrow-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}`} href="#home" aria-label="Wangeci Kariuki, home">
      <span className="brand-mark" aria-hidden="true">WK</span>
      <span className="brand-text">
        <strong>Wangeci Kariuki</strong>
        <small>Web developer</small>
      </span>
    </a>
  )
}

function ThafariPreview() {
  return (
    <div className="thafari-preview" aria-label="Illustrated preview of the Thafari safari booking website">
      <div className="preview-toolbar">
        <span className="preview-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="preview-url">thafari.vercel.app</span>
        <span className="preview-menu" aria-hidden="true">···</span>
      </div>
      <div className="preview-page">
        <div className="preview-nav">
          <span className="preview-logo">THAFARI<span>✳</span></span>
          <span className="preview-nav-label">Explore tours&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span>
          <span className="preview-nav-button">Find a safari ↗</span>
        </div>
        <div className="preview-main">
          <div className="preview-main-copy">
            <span className="preview-kicker">SAFARIS IN EAST AFRICA</span>
            <strong>Make room<br />for discovery.</strong>
            <span className="preview-line" />
            <span className="preview-subline">Find a trip that fits your plans.</span>
          </div>
          <div className="preview-landscape" aria-hidden="true">
            <span className="preview-sun" />
            <span className="preview-hill preview-hill-one" />
            <span className="preview-hill preview-hill-two" />
            <span className="preview-hill preview-hill-three" />
            <span className="preview-tree preview-tree-one" />
            <span className="preview-tree preview-tree-two" />
          </div>
        </div>
        <div className="preview-bottom"><span>TOURS TO REMEMBER</span><span>KENYA · EAST AFRICA</span></div>
      </div>
      <div className="preview-caption"><span>LIVE PROJECT</span><span>01 / 01</span></div>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 8.2c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.1-.2.3-.1.5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .5-.2 1.1-.6 1.4-.5.5-1.1.7-1.8.6-1.1-.1-2.5-.8-3.8-2-1.1-1.1-1.9-2.4-2-3.5-.1-.8.2-1.4.8-2.2Z" fill="currentColor" />
    </svg>
  )
}

function FloatingWhatsApp() {
  const message = encodeURIComponent("Hi Wangeci, I found your portfolio and would like to discuss a project.")

  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/254742023374?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wangeci Kariuki on WhatsApp"
      title="Chat with Wangeci on WhatsApp"
    >
      <span className="whatsapp-icon"><WhatsAppIcon /></span>
      <span className="whatsapp-copy"><strong>Chat on WhatsApp</strong><small>Discuss a project</small></span>
      <span className="whatsapp-arrow" aria-hidden="true">↗</span>
    </a>
  )
}

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <a className="brand" href="/" aria-label="Wangeci Kariuki, home">
        <span className="brand-mark" aria-hidden="true">WK</span>
        <span className="brand-text"><strong>Wangeci Kariuki</strong><small>Web developer</small></span>
      </a>
      <p className="not-found-label">ERROR · 404</p>
      <h1>This page<br /><span>isn’t available.</span></h1>
      <p className="not-found-copy">The address may be incorrect or the page may have moved. You can return to the portfolio and continue from there.</p>
      <a className="button button-primary" href="/">Back to the portfolio <ArrowIcon /></a>
      <p className="not-found-footer">WANGECI KARIUKI · NAIROBI, KENYA</p>
      <FloatingWhatsApp />
    </main>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/"

  if (pathname !== "/" && pathname !== "/index.html") {
    return <NotFoundPage />
  }

  const closeMenu = () => setMenuOpen(false)

  const handleContactSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`)
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\nProject details:\n${form.get("message")}`,
    )
    window.location.href = `mailto:wangecikariu.luc@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell" id="home">
      <div className="announcement-bar">
        <span>WANGECI KARIUKI <span className="announcement-separator">/</span> WEB DEVELOPER</span>
        <span><i className="status-dot" /> Available for selected projects <span className="announcement-location">· Nairobi, Kenya</span></span>
      </div>

      <header className="site-header">
        <Brand />
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className={`menu-icon${menuOpen ? " is-open" : ""}`} aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero content-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="section-kicker"><span className="kicker-rule" /> Web development · Nairobi, Kenya</p>
            <h1 id="hero-title">Websites and digital tools that help your business <span>move forward.</span></h1>
            <p className="hero-intro">I’m Wangeci Kariuki, a web developer who builds clear, responsive websites and practical web applications for businesses and people with ideas to bring online.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button button-secondary" href="#contact">Discuss a project <ArrowIcon diagonal /></a>
            </div>
            <div className="hero-highlights" aria-label="Areas of focus">
              <span>Business websites</span>
              <span>Web applications</span>
              <span>Responsive design</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-heading"><span>SELECTED PROJECT</span><span>01 / 01</span></div>
            <ThafariPreview />
            <div className="hero-visual-note"><p>Thoughtful design. Practical functionality.<br /><strong>Built around the people using it.</strong></p></div>
          </div>
        </section>

        <section className="audience-section section-block" aria-labelledby="audience-title">
          <div className="content-width">
            <div className="section-intro">
              <div><p className="section-kicker"><span className="section-index">01</span> Who I work with</p><h2 id="audience-title">Web solutions for<br /><span>real-world needs.</span></h2></div>
              <p className="section-summary">The right website should serve a clear purpose. I work with people who need a stronger online presence or a useful digital product.</p>
            </div>
            <div className="audience-grid">
              {audiences.map((item) => (
                <article className="audience-card" key={item.number}>
                  <span className="card-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href="#contact" aria-label={`Discuss ${item.title.toLowerCase()}`}>Discuss your project <ArrowIcon diagonal /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-block" id="work" aria-labelledby="work-title">
          <div className="content-width">
            <div className="section-intro">
              <div><p className="section-kicker"><span className="section-index">02</span> Selected work</p><h2 id="work-title">A project built<br /><span>from the ground up.</span></h2></div>
              <p className="section-summary">Thafari is my featured full-stack project. It brings customer booking journeys and administrative workflows into one platform.</p>
            </div>
            <article className="featured-project">
              <div className="featured-visual"><ThafariPreview /><span className="featured-visual-note">FULL-STACK WEB APPLICATION</span></div>
              <div className="featured-details">
                <div className="project-heading-row"><p className="project-label">01 / FEATURED PROJECT</p><span className="project-status"><i /> Live</span></div>
                <h3>Thafari</h3>
                <p className="project-lede">A safari booking platform designed around the complete customer journey.</p>
                <p className="project-description">I built Thafari to bring tour discovery, bookings, payment workflows and role-based dashboards into one place for travellers, tour operators and administrators.</p>
                <div className="project-highlights"><span>Tour discovery</span><span>Booking management</span><span>Payment workflows</span><span>Role-based dashboards</span></div>
                <div className="tech-stack"><span>TECHNOLOGY</span><p>React · JavaScript · Flask · Python · MySQL</p></div>
                <a className="inline-link" href="https://thafari.vercel.app/" target="_blank" rel="noopener noreferrer">Visit Thafari <ArrowIcon diagonal /></a>
              </div>
            </article>
            <div className="work-footnote"><span>ONE COMPLETED FEATURED PROJECT</span><span>MORE WORK WILL BE ADDED AS IT IS COMPLETED</span></div>
          </div>
        </section>

        <section className="services-section section-block" id="services" aria-labelledby="services-title">
          <div className="content-width">
            <div className="section-intro">
              <div><p className="section-kicker"><span className="section-index">03</span> Services</p><h2 id="services-title">What I can help<br /><span>you build.</span></h2></div>
              <p className="section-summary">From the first version of a website to improvements on an existing platform, the work is guided by your goals and your customers’ needs.</p>
            </div>
            <div className="services-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <div className="service-main"><h3>{service.title}</h3><p>{service.description}</p><span className="service-detail">{service.detail}</span></div>
                  <a className="service-link" href="#contact" aria-label={`Enquire about ${service.title}`}><ArrowIcon diagonal /></a>
                </article>
              ))}
            </div>
            <div className="technology-panel">
              <div><p className="section-kicker">Tools I work with</p><p className="technology-note">A practical stack chosen to suit the needs of the project.</p></div>
              <div className="technology-tags" aria-label="Technology stack">
                {technologies.map((technology) => (
                  <span className={`technology-tag technology-${technology.icon}`} key={technology.icon}>
                    <TechnologyIcon type={technology.icon} />
                    <span className="technology-label">{technology.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="about-section section-block" id="about" aria-labelledby="about-title">
          <div className="content-width about-layout">
            <div className="about-side">
              <span className="about-monogram" aria-hidden="true">WK</span>
              <p className="section-kicker"><span className="section-index">04</span> About Wangeci</p>
              <p className="about-side-note">Web developer<br />Nairobi, Kenya</p>
            </div>
            <div className="about-main">
              <h2 id="about-title">I care about how a website <span>works for people.</span></h2>
              <p className="about-lede">I’m Wangeci Kariuki, a web developer based in Nairobi, Kenya. I build websites and web applications that help people find information, complete tasks and connect with a business or service.</p>
              <p>I enjoy working across the front end and back end, bringing interface design and application logic together. I pay attention to the details that make a product understandable: clear navigation, useful feedback, responsive layouts and workflows that make sense.</p>
              <a className="inline-link" href="#contact">Let’s discuss what you need <ArrowIcon diagonal /></a>
              <div className="process-block">
                <div className="process-heading"><p className="section-kicker">How I work</p><p>Clear steps from first conversation to launch.</p></div>
                <div className="process-grid">
                  {processSteps.map((step) => (
                    <article className="process-step" key={step.number}>
                      <span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="next-section section-block" id="next" aria-labelledby="next-title">
          <div className="content-width">
            <div className="section-intro">
              <div><p className="section-kicker"><span className="section-index">05</span> In the pipeline</p><h2 id="next-title">Ideas I’m planning<br /><span>to bring to life.</span></h2></div>
              <p className="section-summary">These are planned concepts, not completed client projects. I’ll add them to the portfolio as they take shape.</p>
            </div>
            <div className="upcoming-grid">
              {upcomingProjects.map((project) => (
                <article className="upcoming-card" key={project.number}>
                  <div className={`upcoming-art ${project.accent}`} aria-hidden="true"><span className="upcoming-number">{project.number}</span><span className="upcoming-mark">{project.mark}</span><span className="upcoming-art-title">{project.title}</span><span className="upcoming-lines"><i /><i /><i /></span></div>
                  <div className="upcoming-body"><p className="project-label">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="content-width">
            <div className="contact-topline"><p className="section-kicker"><span className="section-index">06</span> Contact</p><span>NAIROBI, KENYA · AVAILABLE FOR SELECTED PROJECTS</span></div>
            <div className="contact-layout">
              <div className="contact-copy">
                <h2 id="contact-title">Have a project<br />in mind? <span>Let’s talk.</span></h2>
                <p>Tell me what you’re working on, what you need help with or where you’d like to start. We can discuss the scope and next steps.</p>
                <a className="button button-lime" href="https://wa.me/254742023374?text=Hi%20Wangeci%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">Start a WhatsApp chat <ArrowIcon diagonal /></a>
              </div>
              <div className="contact-details">
                <a className="contact-detail" href="mailto:wangecikariu.luc@gmail.com"><span>Email</span><strong>wangecikariu.luc@gmail.com</strong><ArrowIcon diagonal /></a>
                <a className="contact-detail" href="tel:+254742023374"><span>Phone</span><strong>0742 023 374</strong><ArrowIcon diagonal /></a>
                <a className="contact-detail" href="https://wa.me/254742023374" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>Message me directly</strong><ArrowIcon diagonal /></a>
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <p>Or send a project enquiry</p>
                  <label>Your name<input type="text" name="name" autoComplete="name" placeholder="Name" required /></label>
                  <label>Your email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
                  <label>What do you need?<textarea name="message" rows="3" placeholder="A few details about your project" required /></label>
                  <button className="button button-lime" type="submit">Prepare an email <ArrowIcon diagonal /></button>
                  <small>This opens your email app so you can review and send the message.</small>
                </form>
              </div>
            </div>
            <footer className="site-footer">
              <Brand footer />
              <p>Websites and web applications built with care.</p>
              <a href="#home">Back to top ↑</a>
              <span>© {new Date().getFullYear()} Wangeci Kariuki</span>
            </footer>
          </div>
        </section>
      </main>
      <FloatingWhatsApp />
    </div>
  )
}

export default App
