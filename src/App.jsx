import { useEffect, useState } from "react"
import "./App.css"

const projects = [
  {
    slug: "kaffi",
    name: "KAFFI",
    type: "MY PROJECT",
    kind: "Community initiative website",
    summary: "A digital home for a community initiative supporting women, girls and families through dignity, care and practical support.",
    description: "KAFFI is a community initiative focused on dignity, hope and compassion. The website introduces its mission and programmes, shares community updates and provides pathways for people to learn about the initiative, seek support, or get involved. The project is designed to support early outreach and partnership-building as KAFFI works towards its Nairobi pilot.",
    role: "Initiative concept, website planning, design and development",
    stack: ["React", "Vite", "JavaScript", "Supabase", "Cloudflare Pages"],
    features: ["Programme information for Menstrual Dignity, Baby & Family Care, and Safe Space", "Events and community updates", "Gallery content management", "Staff and admin access management", "Contact and partnership pathways", "Responsive layouts and mobile-friendly experience"],
    url: "https://kaffi-website.pages.dev/",
    status: "Live website · Domain planned",
    screenshot: "/images/projects/kaffi.webp",
  },

  {
    slug: "thafari",
    name: "Thafari",
    type: "MY PRODUCT",
    kind: "Full-stack web application",
    summary: "A safari booking platform designed around the complete traveller and operator journey.",
    description: "Thafari brings tour discovery, departures, reservations, payment workflows and role-based dashboards into one platform for travellers, tour operators and administrators.",
    role: "Product concept, product planning, frontend and backend development",
    stack: ["React", "JavaScript", "Python", "Flask", "MySQL"],
    features: ["Tour and departure discovery", "Booking and reservation management", "Payment workflows", "Role-based dashboards", "Administrative tour management"],
    url: "https://thafari.vercel.app/",
    status: "Live project",
    screenshot: "/images/projects/thafari.webp",
  },
  {
    slug: "fsl-credit",
    name: "FSL Credit",
    type: "CLIENT PROJECT",
    kind: "Financial services website",
    summary: "A professional digital presence for a credit and lending business.",
    description: "A business website designed to make financial products easier to understand and help prospective customers explore lending information, impact initiatives and career opportunities.",
    role: "Website design and development",
    stack: ["React", "JavaScript", "CSS", "Cloudflare Pages"],
    features: ["Financial product and loan information", "Loan calculators and application journeys", "Frequently asked questions", "Impact information", "Careers and vacancy information"],
    url: "https://fsl-credit.pages.dev/",
    //url: "https://fslcredit.co.ke/",
    status: "Live client website",
    screenshot: "/images/projects/fsl-credit.webp",
    gallery: ["/images/projects/fsl-credit-detail.webp"],
  },
  {
    slug: "lumina-wax-bar",
    name: "Lumina Wax Bar",
    type: "CLIENT DEMO",
    kind: "Beauty and wellness website",
    summary: "A polished website demo for Lumina Wax Bar, presenting its treatments and customer booking experience.",
    description: "A customer-facing website demo for Lumina Wax Bar, designed to present its treatments, brand experience and booking options in a calm, welcoming way.",
    role: "Website design and development demo",
    stack: ["React", "JavaScript", "CSS", "Vercel"],
    features: ["Service presentation", "Responsive layouts", "Customer enquiry and booking journey", "Business information and contact details"],
    url: "https://gladwins-waxing-demo.vercel.app/",
    status: "Live demo",
    screenshot: "/images/projects/lumina-wax-bar.webp",
  },
  {
    slug: "social-alchemy",
    name: "Social Alchemy",
    type: "CLIENT PROJECT",
    kind: "Google Sites website",
    summary: "A digital home for an event curation and hosting brand.",
    description: "A Google Sites project created to introduce the brand, communicate its services, showcase event imagery and make it easier for visitors to enquire.",
    role: "Website structure, design and Google Sites implementation",
    stack: ["Google Sites"],
    features: ["Brand and about information", "Services presentation", "Gallery", "Contact and enquiry information"],
    url: "https://sites.google.com/view/social-alchemy",
    status: "Published client website",
    screenshot: "/images/projects/social-alchemy.webp",
  },
]

const services = [
  { number: "01", title: "Website design & development", description: "Responsive business websites, landing pages and portfolios built around your audience and the action you want visitors to take.", detail: "Business websites · Landing pages · Portfolio websites" },
  { number: "02", title: "Web application development", description: "Custom platforms and practical digital tools that support real business workflows, from customer journeys to administration.", detail: "Booking systems · Dashboards · Management platforms" },
  { number: "03", title: "Google Sites development", description: "Professional, easy-to-manage websites for small businesses, community organisations, events and teams that need a simpler web presence.", detail: "Business websites · Organisation websites · Event websites" },
  { number: "04", title: "Website redesign & improvements", description: "A considered refresh of an existing website, with clearer structure, better mobile usability and a more consistent visual experience.", detail: "Redesigns · Responsive improvements · Content structure" },
  { number: "05", title: "Ongoing website support", description: "Practical updates and maintenance to help keep a website useful, secure and ready to grow with the business.", detail: "Content updates · Maintenance · On-page SEO foundations" },
]

const technologies = [
  { name: "React", mark: "R", group: "Frontend", detail: "Build interactive interfaces and reusable page components." },
  { name: "JavaScript", mark: "JS", group: "Programming", detail: "Add behaviour, form interactions and dynamic features." },
  { name: "HTML & CSS", mark: "H/C", group: "Web foundations", detail: "Structure pages and create responsive layouts." },
  { name: "Python", mark: "Py", group: "Backend", detail: "Implement application logic and data workflows." },
  { name: "Flask", mark: "F", group: "Backend framework", detail: "Build web routes, APIs and server-side functionality." },
  { name: "MySQL", mark: "SQL", group: "Database", detail: "Store and organise application data reliably." },
  { name: "SQLAlchemy", mark: "SA", group: "Data layer", detail: "Work with relational data through Python models and ORM queries." },
  { name: "Google Sites", mark: "G", group: "Website platform", detail: "Create straightforward, easy-to-manage business and organisation websites." }
]

function navigate(path) {
  window.history.pushState({}, "", path)
  window.dispatchEvent(new PopStateEvent("popstate"))
  window.scrollTo({ top: 0, behavior: "instant" })
}

function Link({ to, children, className = "", onClick, ...props }) {
  return <a href={to} className={className} onClick={(event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (to.startsWith("/") && !props.target) {
      event.preventDefault()
      navigate(to)
    }
  }} {...props}>{children}</a>
}

function Brand({ footer = false }) {
  return (
    <Link to="/" className={`brand${footer ? " brand-footer" : ""}`} aria-label="Wangeci Kariuki, home">
      <span className="brand-mark" aria-hidden="true">WK</span>
      <span className="brand-text"><strong>Wangeci Kariuki</strong><small>Web developer</small></span>
    </Link>
  )
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M9 8.2c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.1-.2.3-.1.5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .5-.2 1.1-.6 1.4-.5.5-1.1.7-1.8.6-1.1-.1-2.5-.8-3.8-2-1.1-1.1-1.9-2.4-2-3.5-.1-.8.2-1.4.8-2.2Z" fill="currentColor"/></svg>
}

function FloatingWhatsApp() {
  const message = encodeURIComponent("Hi Wangeci, I found your portfolio and would like to discuss a project.")
  return <a className="floating-whatsapp" href={`https://wa.me/254742023374?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with Wangeci Kariuki on WhatsApp"><span className="whatsapp-icon"><WhatsAppIcon /></span><span className="whatsapp-copy"><strong>Chat on WhatsApp</strong><small>Discuss a project</small></span></a>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <>
    <div className="announcement-bar"><span>WANGECI KARIUKI <span className="announcement-separator">/</span> WEB DEVELOPER</span><span><i className="status-dot" /> Available for selected projects <span className="announcement-location">· Nairobi, Kenya</span></span></div>
    <header className="site-header">
      <Brand />
      <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}><span>{menuOpen ? "Close" : "Menu"}</span><span className={`menu-icon${menuOpen ? " is-open" : ""}`} aria-hidden="true"><i /><i /></span></button>
      <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        <Link to="/work" onClick={closeMenu}>Work</Link>
        <Link to="/services" onClick={closeMenu}>Services</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/contact" className="nav-contact" onClick={closeMenu}>Contact</Link>
      </nav>
    </header>
  </>
}

function Footer() {
  return <footer className="site-footer"><Brand footer /><p>Websites and web applications built with care.</p><Link to="/contact">Start a conversation</Link><span>© {new Date().getFullYear()} Wangeci Kariuki</span></footer>
}

function SiteLayout({ children, darkFooter = true }) {
  return <div className="site-shell"><Header />{children}<div className={darkFooter ? "footer-wrap" : "footer-wrap footer-wrap-light"}><div className="content-width"><Footer /></div></div><FloatingWhatsApp /></div>
}

function SectionIntro({ number, label, title, accent, summary }) {
  return <div className="section-intro"><div><p className="section-kicker"><span className="section-index">{number}</span> {label}</p><h2>{title}<br /><span>{accent}</span></h2></div>{summary && <p className="section-summary">{summary}</p>}</div>
}

function ProjectPreview({ project, large = false }) {
  return <div className={`project-preview${large ? " project-preview-large" : ""}`}>
    <div className="preview-topline"><span className="preview-browser-dots"><i /><i /><i /></span><span>{project.name}</span><span className="preview-browser-label">PROJECT PREVIEW</span></div>
    {project.screenshot ? <img className="project-screenshot" src={project.screenshot} alt={`${project.name} live website homepage`} loading={large ? "eager" : "lazy"} decoding="async" fetchPriority={large ? "high" : "auto"} /> : <div className={`preview-placeholder preview-${project.slug}`}>
      <span className="preview-overline">{project.kind}</span>
      <strong>{project.name}</strong>
      <span className="preview-description">{project.summary}</span>
    </div>}
  </div>
}

function OwnershipLabel({ type }) {
  const variant = type === "MY PRODUCT" || type === "MY PROJECT" ? "ownership-own" : type === "CLIENT DEMO" ? "ownership-demo" : "ownership-client"
  return <span className={`ownership-label ${variant}`}>{type}</span>
}

function ProjectCard({ project, index }) {
  return <article className="project-card">
    <Link to={`/work/${project.slug}`} className="project-card-image" aria-label={`View ${project.name} case study`}><ProjectPreview project={project} /></Link>
    <div className="project-card-content">
      <div className="project-card-meta"><OwnershipLabel type={project.type} /><span>{String(index + 1).padStart(2, "0")}</span></div>
      <p className="project-kind">{project.kind}</p>
      <h3><Link to={`/work/${project.slug}`}>{project.name}</Link></h3>
      <p>{project.summary}</p>
      <Link to={`/work/${project.slug}`} className="text-link">View project</Link>
    </div>
  </article>
}

function HomePage() {
  return <SiteLayout>
    <main>
      <section className="hero content-width">
        <div className="hero-copy"><p className="section-kicker"><span className="kicker-rule" /> Independent web developer · Nairobi, Kenya</p><h1>Websites and digital tools that help your business <em>move forward.</em></h1><p className="hero-intro">I’m Wangeci Kariuki, a web developer who builds clear, responsive websites and practical web applications for businesses and people with ideas to bring online.</p><div className="hero-actions"><Link className="button button-primary" to="/work">Explore my work</Link><Link className="button button-secondary" to="/contact">Discuss a project</Link></div><div className="hero-highlights"><span>Websites</span><span>Web applications</span><span>Google Sites</span></div></div>
        <div className="hero-visual">
          <p className="hero-visual-heading"><span>SELECTED WORK</span><span>PROJECT SHOWCASE</span></p>
          <div className="featured-viewport" aria-label="A continuously moving showcase of selected projects">
            <div className="featured-track">
              {[...projects, ...projects].map((project, index) => (
                <div className="featured-track-slide" key={`${project.slug}-${index}`} aria-hidden={index >= projects.length}>
                  <Link to={`/work/${project.slug}`} className="featured-project-link" tabIndex={index >= projects.length ? -1 : 0} aria-label={`View ${project.name} project`}>
                    <ProjectPreview project={project} large />
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual-note"><strong>Independent products & client work</strong><Link to="/work" className="text-link">Explore selected work</Link></div>
        </div>
      </section>

      <section className="audience-section section-block"><div className="content-width"><SectionIntro number="01" label="What I do" title="Digital work for" accent="real-world needs." summary="I work with businesses and people building something new, bringing together clear communication, considered design and dependable functionality."/><div className="audience-grid"><article><span>01</span><h3>Build a stronger online presence</h3><p>Give your business a clear, professional website that helps customers understand what you offer.</p></article><article><span>02</span><h3>Turn an idea into a product</h3><p>Plan and build a website or application that helps people explore and use your idea.</p></article><article><span>03</span><h3>Improve what already exists</h3><p>Make an existing website clearer, more useful and easier to use across devices.</p></article></div></div></section>

      <section className="work-section section-block"><div className="content-width"><SectionIntro number="02" label="Selected work" title="A closer look at" accent="what I’ve built." summary="A selection of independent products and client projects, each with a different purpose and set of challenges."/><div className="project-grid project-grid-home">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><div className="section-action"><Link to="/work" className="button button-secondary">View all projects</Link></div></div></section>

      <section className="services-section section-block"><div className="content-width"><SectionIntro number="03" label="Services" title="Ways I can help" accent="you move forward." summary="Choose the level of support that fits your needs, from a straightforward business website to a custom digital product."/><div className="services-list">{services.slice(0, 4).map((service) => <article className="service-row" key={service.number}><span className="service-number">{service.number}</span><div className="service-main"><h3>{service.title}</h3><p>{service.description}</p><span className="service-detail">{service.detail}</span></div></article>)}</div><div className="section-action"><Link to="/services" className="text-link">Explore all services</Link></div></div></section>

      <section className="about-teaser section-block"><div className="content-width about-teaser-layout"><p className="section-kicker"><span className="section-index">04</span> A little about me</p><div><h2>I care about how digital experiences <em>work for people.</em></h2><p>I enjoy working across the front end and back end, bringing interface design and application logic together. My approach is deliberate: understand the problem, plan the experience, build, test and refine.</p><Link to="/about" className="text-link">More about my approach</Link></div></div></section>

      <ContactCallout />
    </main>
  </SiteLayout>
}

function WorkPage() {
  const [filter, setFilter] = useState("ALL")
  const filters = ["ALL", "MY PRODUCTS", "CLIENT PROJECTS"]
  const filtered = projects.filter((project) => filter === "ALL" || (filter === "MY PRODUCTS" ? project.type === "MY PRODUCT" : project.type !== "MY PRODUCT"))
  return <SiteLayout><main className="inner-page content-width"><div className="page-heading"><p className="section-kicker"><span className="kicker-rule" /> Selected work</p><h1>Projects with a <em>purpose.</em></h1><p>A collection of products, client projects and working demos. Each project is labelled so you can see whether it is independently owned or client work.</p></div><div className="filter-bar" aria-label="Filter projects">{filters.map((item) => <button type="button" key={item} className={filter === item ? "filter-button is-active" : "filter-button"} onClick={() => setFilter(item)}>{item === "ALL" ? "All projects" : item === "MY PRODUCTS" ? "My products" : "Client projects"}</button>)}</div><div className="project-grid">{filtered.map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />)}</div></main></SiteLayout>
}

function ProjectDetailPage({ project }) {
  if (!project) return <NotFoundPage />
  return <SiteLayout><main className="project-detail-page content-width"><Link to="/work" className="back-link">Back to selected work</Link><div className="project-detail-heading"><OwnershipLabel type={project.type} /><p className="project-kind">{project.kind}</p><h1>{project.name}</h1><p className="project-detail-lede">{project.summary}</p></div><ProjectPreview project={project} large />{project.gallery?.length > 0 && <section className="project-gallery" aria-label={`${project.name} additional website screenshots`}><p className="section-kicker">MORE OF THE EXPERIENCE</p><div className="project-gallery-grid">{project.gallery.map((image, index) => <img key={image} src={image} alt={`${project.name} website additional view ${index + 1}`} loading="lazy" />)}</div></section>}<div className="case-study-grid"><section><p className="section-kicker">OVERVIEW</p><h2>About the project</h2><p>{project.description}</p><p>{project.screenshot ? "The imagery above is taken from the live website and shows the project as visitors experience it." : "A visual preview is shown here. A captured screenshot of the live website can be added to this case study later."}</p></section><aside><div className="case-study-fact"><span>PROJECT TYPE</span><strong>{project.type === "MY PRODUCT" || project.type === "MY PROJECT" ? "Independently developed project" : project.type === "CLIENT DEMO" ? "Client demonstration project" : "Client project"}</strong></div><div className="case-study-fact"><span>MY CONTRIBUTION</span><strong>{project.role}</strong></div><div className="case-study-fact"><span>STATUS</span><strong>{project.status}</strong></div><div className="case-study-fact"><span>TECHNOLOGIES</span><div className="stack-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>{project.url && <a className="button button-primary case-study-visit" href={project.url} target="_blank" rel="noopener noreferrer">Visit live project</a>}</aside></div><section className="case-study-features"><p className="section-kicker">SELECTED CAPABILITIES</p><h2>What it includes</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section><div className="next-project-row"><Link to="/work" className="button button-secondary">Back to all projects</Link><Link to="/contact" className="button button-primary">Discuss a similar project</Link></div></main></SiteLayout>
}

function ServicesPage() {
  return <SiteLayout><main className="inner-page content-width"><div className="page-heading"><p className="section-kicker"><span className="kicker-rule" /> Services</p><h1>Digital solutions, <em>built around you.</em></h1><p>Whether you need a straightforward website or a custom application, we can start with the problem you need to solve and choose the right approach.</p></div><div className="services-list services-page-list">{services.map((service) => <article className="service-row" key={service.number}><span className="service-number">{service.number}</span><div className="service-main"><h2>{service.title}</h2><p>{service.description}</p><span className="service-detail">{service.detail}</span></div></article>)}</div><section className="technology-panel"><div><p className="section-kicker">Tools and platforms</p><p className="technology-note">The technology is selected to suit the needs and scale of each project.</p></div><div className="technology-grid">{technologies.map((technology) => <article className="technology-card" key={technology.name}><span className="technology-mark" aria-hidden="true">{technology.mark}</span><div className="technology-card-copy"><span className="technology-group">{technology.group}</span><h3>{technology.name}</h3><p>{technology.detail}</p></div></article>)}</div></section><ContactCallout /></main></SiteLayout>
}

function AboutPage() {
  const steps = [{ number: "01", title: "Understand the goal", text: "We clarify who the product serves, what it needs to do and what success should look like." }, { number: "02", title: "Plan the experience", text: "I organise the content, pages, requirements and user journey before implementation." }, { number: "03", title: "Build and test", text: "I develop the agreed functionality and test the experience across screen sizes and key workflows." }, { number: "04", title: "Prepare for launch", text: "We review the result, refine the details and prepare the website or product for launch." }]
  return <SiteLayout><main className="inner-page content-width"><div className="page-heading"><p className="section-kicker"><span className="kicker-rule" /> About</p><h1>Good software starts with <em>understanding people.</em></h1><p>I’m Wangeci Kariuki, a web developer based in Nairobi, Kenya. I build websites and web applications that help people find information, complete tasks and connect with businesses and services.</p></div><div className="about-page-copy"><section><p className="section-kicker">MY APPROACH</p><h2>Thoughtful from the first conversation to the final test.</h2><p>I enjoy working across the front end and back end, bringing interface design and application logic together. I pay attention to the details that make a product understandable: clear navigation, useful feedback, responsive layouts and workflows that make sense.</p><p>I believe in planning before building, understanding the code, testing what we create and improving it until it is ready for real users.</p></section><section className="about-principles"><div><span>01</span><strong>Understand before building</strong></div><div><span>02</span><strong>Keep the experience clear</strong></div><div><span>03</span><strong>Test and refine deliberately</strong></div><div><span>04</span><strong>Build for real-world use</strong></div></section></div><section className="process-block process-page"><p className="section-kicker">HOW I WORK</p><div className="process-grid">{steps.map((step) => <article className="process-step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section><ContactCallout /></main></SiteLayout>
}

function ContactCallout() {
  return <section className="contact-callout"><div><p className="section-kicker">HAVE A PROJECT IN MIND?</p><h2>Let's make something <em>useful.</em></h2><p>Tell me what you're working on and where you need support. We can talk through the idea, scope and next steps.</p></div><Link to="/contact" className="button button-light">Start a conversation</Link></section>
}

function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`)
    const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\nProject details:\n${form.get("message")}`)
    window.location.href = `mailto:wangecikariu.luc@gmail.com?subject=${subject}&body=${body}`
  }
  return <SiteLayout><main className="inner-page content-width contact-page"><div className="page-heading"><p className="section-kicker"><span className="kicker-rule" /> Contact</p><h1>Have a project in mind? <em>Let's talk.</em></h1><p>Tell me what you're working on, what you need help with or where you'd like to start. We can discuss the scope and next steps.</p></div><div className="contact-page-grid"><div className="contact-direct"><a href="mailto:wangecikariu.luc@gmail.com"><span>Email</span><strong>wangecikariu.luc@gmail.com</strong></a><a href="tel:+254742023374"><span>Phone</span><strong>0742 023 374</strong></a><a href="https://wa.me/254742023374" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>Message me directly</strong></a><p>Nairobi, Kenya · Available for selected projects</p></div><form className="contact-form" onSubmit={handleSubmit}><h2>Send a project enquiry</h2><label>Your name<input type="text" name="name" autoComplete="name" placeholder="Name" required /></label><label>Your email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label><label>What do you need?<textarea name="message" rows="5" placeholder="A few details about your project" required /></label><button className="button button-primary" type="submit">Prepare an email</button><small>This opens your email app so you can review and send the message.</small></form></div></main></SiteLayout>
}

function NotFoundPage() {
  return <div className="not-found-page"><Brand /><p className="section-kicker">ERROR · 404</p><h1>This page<br /><em>isn't available.</em></h1><p className="not-found-copy">The address may be incorrect or the page may have moved. Return to the portfolio to find the information you need.</p><Link to="/" className="button button-primary">Back to the portfolio</Link><FloatingWhatsApp /></div>
}

function App() {
  const [pathname, setPathname] = useState(window.location.pathname.replace(/\/+$/, "") || "/")
  useEffect(() => {
    const handleLocation = () => setPathname(window.location.pathname.replace(/\/+$/, "") || "/")
    window.addEventListener("popstate", handleLocation)
    return () => window.removeEventListener("popstate", handleLocation)
  }, [])
  useEffect(() => {
    const project = projects.find((item) => pathname === `/work/${item.slug}`)
    const pageDetails = {
      "/": ["Wangeci Kariuki | Web Developer in Nairobi, Kenya", "Independent web developer in Nairobi, Kenya, creating responsive business websites, custom web applications and Google Sites experiences."],
      "/work": ["Selected Work | Wangeci Kariuki", "Explore web applications, business websites and client projects designed and developed by Wangeci Kariuki."],
      "/services": ["Website & Web Application Development Services | Wangeci Kariuki", "Website development, custom web applications, Google Sites websites, redesigns and ongoing website support in Nairobi, Kenya."],
      "/about": ["About Wangeci Kariuki | Independent Web Developer", "Learn about Wangeci Kariuki's approach to planning, designing, building and testing useful digital experiences."],
      "/contact": ["Contact Wangeci Kariuki | Discuss a Website Project", "Get in touch with Wangeci Kariuki to discuss a business website, web application, Google Sites project or website redesign."]
    }
    const [title, description] = project
      ? [`${project.name} | Project by Wangeci Kariuki`, `${project.summary} View the project overview, contribution, technologies and live website.`]
      : (pageDetails[pathname] || ["Page Not Found | Wangeci Kariuki", "The requested page could not be found. Explore Wangeci Kariuki's website development portfolio."])
    document.title = title
    const origin = window.location.origin
    const canonicalUrl = `${origin}${pathname === "/" ? "/" : pathname}`
    const imageUrl = project?.screenshot ? `${origin}${project.screenshot}` : `${origin}/og-image.png`
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector)
      if (!element) {
        element = document.createElement("meta")
        const [key, keyValue] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1)
        element.setAttribute(key, keyValue)
        document.head.appendChild(element)
      }
      element.setAttribute("content", value)
    }
    setMeta('meta[name="description"]', "name", description)
    setMeta('meta[name="robots"]', "name", "index, follow")
    setMeta('meta[property="og:type"]', "property", project ? "article" : "website")
    setMeta('meta[property="og:title"]', "property", title)
    setMeta('meta[property="og:description"]', "property", description)
    setMeta('meta[property="og:url"]', "property", canonicalUrl)
    setMeta('meta[property="og:image"]', "property", imageUrl)
    setMeta('meta[property="og:image:alt"]', "property", project ? `${project.name} website preview` : "Wangeci Kariuki web development portfolio")
    setMeta('meta[name="twitter:card"]', "name", "summary_large_image")
    setMeta('meta[name="twitter:title"]', "name", title)
    setMeta('meta[name="twitter:description"]', "name", description)
    setMeta('meta[name="twitter:image"]', "name", imageUrl)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical) }
    canonical.href = canonicalUrl

    let structuredData = document.getElementById("portfolio-structured-data")
    if (!structuredData) { structuredData = document.createElement("script"); structuredData.id = "portfolio-structured-data"; structuredData.type = "application/ld+json"; document.head.appendChild(structuredData) }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": project ? "CreativeWork" : "Person",
      name: project ? project.name : "Wangeci Kariuki",
      url: canonicalUrl,
      ...(project ? { description, image: imageUrl, creator: { "@type": "Person", name: "Wangeci Kariuki" } } : {
        jobTitle: "Independent Web Developer",
        description,
        address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
        knowsAbout: ["Website development", "Web application development", "React", "Python", "Flask", "Google Sites"]
      })
    })
  }, [pathname])
  if (pathname === "/" || pathname === "/index.html") return <HomePage />
  if (pathname === "/work") return <WorkPage />
  if (pathname === "/services") return <ServicesPage />
  if (pathname === "/about") return <AboutPage />
  if (pathname === "/contact") return <ContactPage />
  if (pathname.startsWith("/work/")) return <ProjectDetailPage project={projects.find((item) => pathname === `/work/${item.slug}`)} />
  return <NotFoundPage />
}

export default App
