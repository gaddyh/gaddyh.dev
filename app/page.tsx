import Image from "next/image";
import Link from "next/link";

const services = [
  { id: "audit", number: "01", name: "AI Reliability Audit", label: "FLAGSHIP SERVICE", price: "$2,500", duration: "5–7 working days", description: "Find out where your AI breaks before your customers do.", items: ["Failure modes and edge-case analysis", "Starter evaluation suite with expected outcomes", "Prioritized findings and remediation roadmap"], outcome: "Know what works, what fails, and what to fix next." },
  { id: "rescue", number: "02", name: "AI-built Code Review", label: "FOR FOUNDERS", price: "$1,500", duration: "Scoped review", description: "Built something with AI? Get an independent engineering review before launch.", items: ["Architecture and critical workflow review", "Risk, maintainability and test gaps", "Practical launch-readiness checklist"], outcome: "A clear path from prototype to a more dependable product." },
  { id: "cost", number: "03", name: "LLM Cost Optimization", label: "FOR LIVE PRODUCTS", price: "$1,500", duration: "Scoped assessment", description: "Make every model call earn its place without blindly sacrificing quality.", items: ["Token usage and model selection analysis", "Caching and redundant-call opportunities", "Quality and cost comparison on agreed test cases"], outcome: "Evidence-based recommendations for lower inference costs." },
];

const projects = [
  { name: "Echo Guard", category: "EVALUATION ENGINEERING · CASE STUDY", image: "/og-guard-v3.png", description: "A real-world miss exposed a blind spot: 89% to 68% on an expanded benchmark. Failure analysis drove a dedicated analyzer reaching 79% on difficult cases. 556 evaluations across five suites.", href: "/work/echo-guard", link: "Read case study" },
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

const exampleCases = [
  ["Ambiguous intent", "Ask for clarification", "PASS"],
  ["Missing context", "Return uncertainty", "PASS"],
  ["Invalid tool input", "Reject the action", "FAIL"],
  ["Retry after timeout", "Avoid duplicate action", "PASS"],
];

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
          <p className={"gh-eyebrow"}><span className={"gh-dot"} /> INDEPENDENT AI SYSTEMS ENGINEER</p>
          <h1>Your AI works.<br /><em>But can you trust it?</em></h1>
          <p className={"gh-lead"}>I help startups and product teams find hidden failures, build meaningful evaluations, and make AI systems more reliable — before and after launch.</p>
          <ContactActions />
          <p className={"gh-note"}>Direct access to a senior engineer. Clear scope. Practical deliverables.</p>
        </div>
        <div className={"gh-heroVisual"}>
          <div className={"gh-visualTop"}><span><i /> EVALUATION LAB</span><span>ILLUSTRATIVE</span></div>
          <div className={"gh-visualBody"}>
            <p className={"gh-visualLabel"}>BEHAVIOR UNDER TEST</p>
            <h2>Evidence, not assumptions.</h2>
            <div className={"gh-metric"}><div><strong>3 / 4</strong><span>example cases passed</span></div><div className={"gh-meter"} aria-hidden="true"><i/><i/><i/><i/></div></div>
            <div className={"gh-caseRows"}>
              {exampleCases.map(([name, expected, result]) => <div key={name} className={"gh-caseRow"}><div><b>{name}</b><small>{expected}</small></div><span className={result === "FAIL" ? "gh-fail" : "gh-pass"}>{result === "FAIL" ? "×" : "✓"} {result}</span></div>)}
            </div>
            <p className={"gh-visualFoot"}>01 failure → reproduce → fix → regression test</p>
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
        <h2>I question assumptions.<br /><em>I build what holds up.</em></h2>
        <p>I&apos;m deliberately skeptical of first answers, including my own. My approach is evaluation-driven: define expected behavior, find counterexamples, measure the result, and verify the improvement.</p>
        <div className={"gh-steps"}>{[
          ["01", "Define", "Agree on the critical behavior and what success means."],
          ["02", "Test", "Reproduce failures with authorized, representative test cases."],
          ["03", "Prioritize", "Separate real risks from noise and identify the highest-value fixes."],
          ["04", "Verify", "Compare results and leave a repeatable test process."],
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

      <section className={"gh-about"} id="about"><div><p className={"gh-eyebrow"}>04 / ABOUT ME</p><h2>Curious by nature.<br />Skeptical by discipline.</h2></div><div><p>I&apos;m Gaddy Henquin, an independent software engineer and systems architect with over 25 years of experience. I work across architecture, implementation, deployment, evaluation and continuous improvement.</p><p>I combine probabilistic AI with explicit contracts, deterministic execution and honest measurement. When something fails, I want to understand why — not just patch the symptom.</p><a href="https://github.com/gaddyh" target="_blank" rel="noopener noreferrer">Explore my engineering on GitHub <Arrow /></a></div></section>

      <section className={"gh-contact"} id="contact"><p className={"gh-eyebrow"}>05 / LET&apos;S TALK</p><h2>What are you<br /><em>trying to make work?</em></h2><p>Tell me what you&apos;ve built, what worries you, and what you want to improve. We&apos;ll decide whether a focused engagement makes sense.</p><ContactActions /><p className={"gh-note"}>A short description is enough to start.</p></section>
      <footer className={"gh-footer"}><span>© 2026 Gaddy Henquin</span><span>Independent AI engineering · Israel / worldwide</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
