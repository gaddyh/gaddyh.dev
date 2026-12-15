import Image from "next/image";
import Link from "next/link";
import { GuardAgreementMatrix } from "./components/guard-agreement-matrix";

const services = [
  { id: "audit", number: "01", name: "AI Reliability Audit", label: "FLAGSHIP SERVICE", price: "$2,500", duration: "5–7 working days", description: "Find out where your AI breaks before your customers do.", items: ["Failure modes and edge-case analysis", "Starter evaluation suite with explicit expected outputs", "Production review and regression roadmap"], outcome: "Know what works, what fails, and what to fix next." },
  { id: "rescue", number: "02", name: "AI-built Code Review", label: "FOR FOUNDERS", price: "$1,500", duration: "Scoped review", description: "Built something with AI? Get an independent engineering review before launch.", items: ["Architecture and critical workflow review", "Risk, maintainability and test gaps", "Practical launch-readiness checklist"], outcome: "A clear path from prototype to a more dependable product." },
  { id: "cost", number: "03", name: "LLM Cost Optimization", label: "FOR LIVE PRODUCTS", price: "$1,500", duration: "Scoped assessment", description: "Make every model call earn its place without blindly sacrificing quality.", items: ["Token usage and model selection analysis", "Caching and redundant-call opportunities", "Quality and cost comparison on agreed test cases"], outcome: "Evidence-based recommendations for lower inference costs." },
];

const projects = [
  { name: "Echo Guard", category: "EVALUATION ENGINEERING · CASE STUDY", image: "/og-guard-v3.png", description: "A production reliability case study: analyzer–judge disagreements reveal potential failures, blind review estimates quality, and human-approved examples grow the regression suite.", href: "/work/echo-guard", link: "Read case study" },
  { name: "TamiTor", category: "AGENT WORKFLOWS", image: "/tamitor-showcase.png", description: "Conversational scheduling with structured decisions, validation and real calendar actions.", href: "/work/tamitor", link: "Read case study" },
  { name: "Barcode Scanner", category: "BUSINESS AUTOMATION", image: "/barcode-scanner-showcase.png", description: "Turning images of boxes into structured barcode data for operational workflows.", href: "https://github.com/gaddyh/barcode-scanner", link: "Explore project" },
  { name: "Echo", category: "CONTEXTUAL AI", image: "/og-echo.png", description: "An event-driven messaging assistant with contextual interpretation, state and actionable follow-ups.", href: "https://github.com/gaddyh/echo-v2", link: "Explore project" },
];

function message(topic: string) {
  return "https://wa.me/972546610653?text=" + encodeURIComponent("Hi Gaddy, I'd like to discuss " + topic + ".");
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

function ContactActions() {
  return <div className={"gh-actions"}>
    <a className={"gh-button"} href={message("an AI engineering project")} target="_blank" rel="noopener noreferrer">Discuss your project <Arrow /></a>
    <a className={"gh-secondary"} href="mailto:hello@gaddyh.dev?subject=AI%20engineering%20project">Email me <Arrow /></a>
  </div>;
}

export default function Home() {
  return (
    <main className={"gh-home"} id="top">
      <a className={"gh-skip"} href="#content">Skip to content</a>
      <header className={"gh-header"}>
        <a className={"gh-brand"} href="#top">gaddyh<span>.</span><small>Gaddy Henquin</small></a>
        <nav aria-label="Main navigation"><a href="#services">Services</a><a href="#work">Work</a><a href="#approach">Approach</a></nav>
        <a className={"gh-headerContact"} href="#contact">Let&apos;s talk <Arrow /></a>
      </header>

      <section className={"gh-hero"} id="content">
        <div className={"gh-heroCopy"}>
          <p className={"gh-eyebrow"}><span className={"gh-dot"} /> AI RELIABILITY &amp; EVALUATION ENGINEER</p>
          <h1>Your AI works.<br /><em>But can you trust it?</em></h1>
          <p className={"gh-lead"}>I build AI systems that discover hidden failures, measure their reliability, and improve through human-grounded feedback loops — before and after launch.</p>
          <ContactActions />
          <p className={"gh-note"}>Direct access to a senior engineer. Clear scope. Practical deliverables.</p>
        </div>
        <div className={"gh-heroVisual"}>
          <div className={"gh-visualTop"}><span><i /> ECHO GUARD</span><span>PRODUCTION SNAPSHOT</span></div>
          <div className={"gh-visualBody"}>
            <h2>One disagreement worth investigating.</h2>
            <GuardAgreementMatrix />
            <p className={"gh-visualFoot"}>The judge suggests where to look. Human feedback establishes the reference label.</p>
            <Link className="gh-visualLink" href="/work/echo-guard">How the feedback loop works <Arrow /></Link>
          </div>
        </div>
      </section>

      <div className={"gh-credentials"}><span>25+ years building software</span><span>Evaluation-driven development</span><span>Israel · Worldwide remote</span></div>

      <section className={"gh-section"} id="services">
        <div className={"gh-sectionHead"}><div><p className={"gh-eyebrow"}>01 / SERVICES</p><h2>Make the next step obvious.</h2></div><p>Focused freelance engagements with a defined scope, tangible deliverables and actionable findings.</p></div>
        <div className={"gh-serviceGrid"}>
          {services.map(service => <article className={"gh-service"} id={service.id} key={service.id}>
            <div className={"gh-cardTop"}><span>{service.number}</span><span>{service.label}</span></div>
            <h3>{service.name}</h3><p>{service.description}</p>
            <div className={"gh-price"}><small>STARTING AT</small><strong>{service.price}</strong><span>{service.duration}</span></div>
            <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
            <p className={"gh-outcome"}>{service.outcome}</p>
            <a href={message(service.name)} target="_blank" rel="noopener noreferrer" className={"gh-serviceLink"}>Discuss this service <Arrow /></a>
            {service.id === "audit" && <Link className={"gh-serviceLink"} href="/work/echo-guard">See a real evaluation case study <Arrow /></Link>}
          </article>)}
        </div>
        <p className={"gh-note"}>Indicative starting prices in USD for local and international clients; final scope and quote agreed before work begins. Larger implementations and ongoing support can be scoped separately.</p>
      </section>

      <section className={"gh-method"} id="approach">
        <p className={"gh-eyebrow"}>02 / HOW I WORK</p>
        <h2>You label.<br /><em>The system learns.</em></h2>
        <p>Evaluation-driven development starts with explicit expected behavior. I build the machinery to find counterexamples, collect independent human labels, promote understood failures into regression tests, and verify changes before release.</p>
        <div className={"gh-steps"}>{[
          ["01", "Define", "Version explicit expected outcomes in a canonical dataset."],
          ["02", "Discover", "Use production disagreements to surface potential failures."],
          ["03", "Label", "Separate investigations from blind, representative human review."],
          ["04", "Verify", "Approve regression cases and rerun the full regression suite before prompt changes."],
        ].map(([n,title,copy]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <p className={"gh-methodNote"}>Work in your approved environment, with synthetic or appropriately authorized data wherever possible. No need to transfer production customer data by default.</p>
      </section>

      <section className={"gh-section"} id="work">
        <div className={"gh-sectionHead"}><div><p className={"gh-eyebrow"}>03 / SELECTED WORK</p><h2>Built, tested, iterated.</h2></div><p>Hands-on experience across AI products, event-driven systems, evaluation and operational reliability.</p></div>
        <div className={"gh-projectGrid"}>{projects.map(project => <article key={project.name} className={"gh-project"}>
          <div className={"gh-projectImage"}><Image src={project.image} alt={project.name + " illustrative product showcase"} width={1672} height={941} sizes="(max-width: 700px) 100vw, 50vw" /></div>
          <div className={"gh-projectText"}><span>{project.category}</span><h3>{project.name}</h3><p>{project.description}</p>{project.href.startsWith("/") ? <Link href={project.href}>{project.link} <Arrow /></Link> : <a href={project.href} target="_blank" rel="noopener noreferrer">{project.link} <Arrow /></a>}</div>
        </article>)}</div>
        <p className={"gh-note"}>Product showcase imagery is illustrative.</p>
      </section>

      <section className={"gh-about"} id="about"><div><p className={"gh-eyebrow"}>04 / ABOUT ME</p><h2>Curious by nature.<br />Skeptical by discipline.</h2></div><div><p>I&apos;m Gaddy Henquin, an independent software engineer and systems architect with over 25 years of experience. I work across architecture, implementation, deployment, evaluation and continuous improvement.</p><p>I combine probabilistic AI with explicit contracts, deterministic execution and honest measurement. As models get smarter, I look for ways to make the surrounding architecture simpler. The goal is a repeatable process for improvement, not just a better prompt.</p><a href="https://github.com/gaddyh" target="_blank" rel="noopener noreferrer">Explore my engineering on GitHub <Arrow /></a></div></section>

      <section className={"gh-contact"} id="contact"><p className={"gh-eyebrow"}>05 / LET&apos;S TALK</p><h2>What are you<br /><em>trying to make work?</em></h2><p>Tell me what you&apos;ve built, what worries you, and what you want to improve. We&apos;ll decide whether a focused engagement makes sense.</p><ContactActions /><p className={"gh-note"}>A short description is enough to start.</p></section>
      <footer className={"gh-footer"}><span>© 2026 Gaddy Henquin</span><span>Independent AI engineering · Israel / worldwide</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}

