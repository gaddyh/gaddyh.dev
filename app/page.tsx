import Image from "next/image";

const services = [
  { number: "01", title: "AI Systems\nArchitecture", copy: "Turn ambiguous requirements into explicit contracts, decision boundaries, persistent state, and dependable execution." },
  { number: "02", title: "Zero-to-One\nProduct Engineering", copy: "Own the journey from problem discovery and product design to implementation, deployment, and real user feedback." },
  { number: "03", title: "AI Evaluation\n& Reliability", copy: "Define expected behavior, build golden datasets, evaluate model outputs, and turn failures into regression tests." },
  { number: "04", title: "Production AI\nEngineering", copy: "Build recoverable event-driven systems, reliable integrations, observable infrastructure, and cost-aware AI pipelines." },
  { number: "05", title: "Technical Leadership\n& Advisory", copy: "Challenge assumptions, evaluate architecture and technical trade-offs, and help teams move from prototypes to sustainable products." },
];

const engineeringSteps = [
  ["Understand", "Identify the actual problem and the decisions that matter."],
  ["Model", "Make uncertainty, constraints, and expected behavior explicit."],
  ["Architect", "Define system boundaries, contracts, state, and recovery."],
  ["Build", "Combine probabilistic intelligence with deterministic execution."],
  ["Evaluate", "Test behavior against real cases and explicit expectations."],
  ["Evolve", "Learn from production, feedback, failures, and costs."],
];

const challenges = [
  ["01", "Your AI demo works. Production is another story.", "Find the failure modes, define meaningful evaluations, and build the controls that make AI dependable."],
  ["02", "You have a complex idea, but no clear technical path.", "Turn ambiguity into a practical architecture, test the assumptions, and build a product around the real problem."],
  ["03", "You need someone to challenge the architecture.", "Get an independent, hands-on engineering perspective on trade-offs, reliability, and what is worth building next."],
];

const contactHref = "mailto:hello@gaddyh.dev?subject=Let%27s%20discuss%20a%20technical%20challenge";

const whatsappHref = "https://wa.me/972546610653?text=" + encodeURIComponent("Hi Gaddy, I came across your website and would like to discuss a technical challenge with you.");

function ContactActions() {
  return (
    <div className="contact-actions">
      <a className="primary-cta whatsapp-cta" href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <Arrow /></a>
      <a className="secondary-cta" href={contactHref}>Send an email <Arrow /></a>
    </div>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className={diagonal ? "arrow arrow-diagonal" : "arrow"}>↗</span>;
}

function SectionIntro({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <div className="section-intro">
      <span className="section-index">{index}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

function TamitorVisual() {
  return (
    <div className="tamitor-visual" aria-label="TamiTor conversational AI scheduling showcase">
      <Image
        src="/tamitor-showcase.png"
        alt="TamiTor conversational AI scheduling showcase"
        fill
        sizes="(max-width: 720px) 100vw, 90vw"
        className="tamitor-image"
      />
    </div>
  );
}

function ProjectVisual({ variant }: { variant: "echo" | "guard" | "barcode" }) {
  const image = {
    echo: ["/og-echo.png", "Echo product artwork"],
    guard: ["/og-guard-v3.png", "Echo Guard product artwork"],
    barcode: ["/barcode-scanner-showcase.png", "Barcode Scanner ERP automation showcase"],
  }[variant];
  return (
    <div className="secondary-visual">
      <Image
        src={image[0]}
        alt={image[1]}
        fill
        sizes="(max-width: 720px) 100vw, 50vw"
        className="project-image"
      />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a href="#top" className="wordmark" aria-label="Gaddy H homepage">gaddyh<span>.</span></a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
          <a className="nav-contact nav-cta" href="#contact">Let&apos;s talk <Arrow /></a>
        </nav>
      </header>

      <section id="top" className="hero shell hero-with-art">
        <div className="hero-layout">
          <div className="hero-content">
        <div className="hero-kicker"><span className="kicker-line" /> AI SYSTEMS ARCHITECT · PRODUCT ENGINEER</div>
        <h1>I question assumptions.<br /><em>I build what holds up.</em></h1>
        <div className="hero-bottom">
          <p className="hero-copy">I turn difficult, ambiguous problems into reliable AI systems and real products. I dig into the details, challenge the obvious answers, and test what matters — from architecture to production.</p>
          <div className="hero-conversion"><ContactActions /><a className="text-link hero-work-link" href="#work">Explore my work <Arrow /></a><p className="cta-note">No technical brief needed. Start with the problem.</p></div>
        </div>
          </div>
          <div className="hero-art" aria-hidden="true" style={{ backgroundImage: "url('/hero-engineering.webp')" }} />
        </div>
        <div className="hero-meta"><span>25+ years building software</span><span>End-to-end product ownership</span><span>Based in Israel · Working worldwide</span></div>
      </section>

      <section className="challenge-section shell section-rule" aria-labelledby="challenge-heading">
        <p className="eyebrow">WHEN TO BRING ME IN</p>
        <h2 id="challenge-heading">Hard problems are<br /><em>where I do my best work.</em></h2>
        <div className="challenge-grid">{challenges.map(([number, title, copy]) => <article key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <ContactActions />
      </section>

      <section id="work" className="work-section shell section-rule">
        <SectionIntro index="01" eyebrow="SELECTED WORK" title="Products built for the real world." />
        <article className="featured-project">
          <div className="project-heading"><div><span className="project-number">01 / 04</span><h3>Echo Guard</h3></div><span className="project-type">AI SAFETY · PILOT</span></div>
          <div className="flagship-visual"><ProjectVisual variant="guard" /></div>
          <div className="project-story"><div><span className="story-label">FLAGSHIP CASE STUDY</span><h4>Making meaningful safety decisions under uncertainty.</h4></div><div><p>An AI safety pilot that analyzes messaging context for potential safety concerns and helps parents recognize when intervention may be appropriate. The challenge is balancing meaningful alerts with uncertainty and unnecessary interruptions.</p><a className="text-link" href="/guard">Visit Echo Guard <Arrow /></a></div></div>
          <div className="highlight-grid flagship-details">
            {[
              ["Event-driven architecture", "Continuous ingestion, deduplication, contextual processing, and persistent state."],
              ["AI under uncertainty", "Explicit positive, negative, and inconclusive assessments instead of forced binary decisions."],
              ["Evaluation-driven engineering", "Golden datasets, independent LLM judges, regression cases, and feedback loops."],
              ["Production ownership", "Messaging workers, session ownership, failure recovery, and operational telemetry."],
              ["Commercial viability", "Model selection, inference costs, infrastructure capacity, and unit economics."],
            ].map(([title, copy]) => <article key={title}><span className="highlight-line" /><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
          <div className="tech-list"><span>Python</span><span>PostgreSQL</span><span>LLM evaluation</span><span>Event-driven systems</span></div>
        </article>
        <div className="project-grid">
          <article className="secondary-project"><TamitorVisual /><div className="secondary-heading"><div><span className="project-number">02 / 04</span><h3>TamiTor</h3></div><span className="project-type">AI SCHEDULING</span></div><p>A conversational scheduling system that turns customer requests into reliable booking workflows and real calendar actions.</p><a className="preview-link" href="/work/tamitor">Explore the case study <span>↗</span></a></article>
          <article className="secondary-project"><ProjectVisual variant="barcode" /><div className="secondary-heading"><div><span className="project-number">03 / 04</span><h3>Barcode Scanner</h3></div><span className="project-type">ERP AUTOMATION</span></div><p>A scanning system that detects barcodes from box photos and turns them into structured business data.</p><a className="preview-link" href="https://github.com/gaddyh/barcode-scanner" target="_blank" rel="noopener noreferrer">View project code <span>↗</span></a></article>
          <article className="secondary-project"><ProjectVisual variant="echo" /><div className="secondary-heading"><div><span className="project-number">04 / 04</span><h3>Echo</h3></div><span className="project-type">CONVERSATION INTELLIGENCE</span></div><p>An AI messaging assistant that identifies conversations needing a response, analyzes context, and turns overlooked messages into actionable follow-ups.</p><a className="preview-link" href="https://github.com/gaddyh/echo-v2" target="_blank" rel="noopener noreferrer">Explore the repository <span>↗</span></a></article>
        </div>
        <p className="illustration-note">Product showcase imagery is illustrative; explore the linked work for implementation details.</p>
      </section>

      <section id="approach" className="proof-section shell section-rule" aria-labelledby="engineering-title">
        <div className="proof-panel">
          <p className="proof-eyebrow">RIGOR OVER REASSURANCE</p>
          <h2 id="engineering-title">The hard part isn&apos;t making AI work once. <em>It&apos;s making it reliable.</em></h2>
          <p className="proof-intro">I&apos;m deliberately skeptical of first answers, including my own. I follow failures to their root cause, ask what the evidence actually supports, and verify assumptions before building on them. AI quality is an engineering discipline. I use evaluation-driven development (EDD) to define what good behavior looks like, measure it against real cases, and improve the system without losing previously validated behavior.</p>
          <div className="proof-grid">
            <div><span>01 /</span><h3>Durable execution</h3><p>Temporal workflows, retries, timeouts, and recovery.</p></div>
            <div><span>02 /</span><h3>Evaluation-driven AI</h3><p>Structured outputs, golden datasets, independent judges, and regression tests.</p></div>
            <div><span>03 /</span><h3>Persistent systems</h3><p>PostgreSQL, Redis, event ingestion, and deduplication.</p></div>
            <div><span>04 /</span><h3>Traceable decisions</h3><p>Decision evidence, operational telemetry, and delivery outcomes.</p></div>
          </div>
          <div className="rigor-grid"><div><h3>Question the premise.</h3><p>Are we solving the right problem? What are we assuming without evidence?</p></div><div><h3>Follow the evidence.</h3><p>Inspect real inputs, edge cases, system behavior, and root causes — not just successful demos.</p></div><div><h3>Prove the improvement.</h3><p>Use explicit expectations and regression tests to check whether a change actually makes the system better.</p></div></div><div className="methodology"><h3>From ambiguity to architecture.</h3><ol className="method-grid">{engineeringSteps.map(([title, copy], i) => <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><h4>{title}</h4><p>{copy}</p></li>)}</ol><p className="method-loop">Production feedback informs the next iteration.</p></div>
          <a className="proof-link" href="https://github.com/gaddyh" target="_blank" rel="noopener noreferrer">Explore my engineering on GitHub <Arrow /></a>
        </div>
      </section>

      <section className="services-section shell section-rule">
        <SectionIntro index="02" eyebrow="HOW I CAN HELP" title="Own the hard problems." />
        <div className="services-grid">{services.map((service) => <article className="service" key={service.number}><span className="service-number">{service.number}</span><h3>{service.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3><p>{service.copy}</p></article>)}</div>
      </section>

      <section className="philosophy-section shell section-rule">
        <SectionIntro index="03" eyebrow="ENGINEERING PHILOSOPHY" title="Intelligent decisions. Deterministic execution." />
        <div className="philosophy-content"><p className="philosophy-lede">I believe AI should make software more capable, not less predictable.</p><div className="philosophy-copy"><p>My systems use language models for understanding and decision-making, while application code controls execution, validation, state, and recovery.</p><p>Because a convincing demo is easy. Building something people can actually depend on is the real engineering challenge.</p></div></div>
      </section>

      <section id="about" className="about-section shell section-rule">
        <SectionIntro index="04" eyebrow="ABOUT ME" title="Engineering with perspective." />
        <div className="about-content"><p className="about-lede">Curious by nature. Skeptical by discipline. Hands-on by choice.</p><div className="about-copy"><p>I&apos;m Gaddy, a software engineer and systems architect with over 25 years of experience. My strength is transforming complex, often ambiguous problems into structured, reliable systems.</p><p>I work across the entire product lifecycle — from challenging initial assumptions and defining architecture to implementation, evaluation, deployment, and continuous improvement.</p><p>I&apos;m particularly interested in problems where the solution isn&apos;t obvious, where AI alone isn&apos;t enough, and where engineering judgment makes the difference between a promising prototype and a dependable product.</p><p><a className="text-link" href="https://github.com/gaddyh" target="_blank" rel="noopener noreferrer">View my GitHub <Arrow /></a></p></div></div>
      </section>

      <section id="contact" className="contact-section shell"><div className="contact-label">05 <span>LET&apos;S BUILD SOMETHING</span></div><h2>Bring me the problem.<br /><em>We&apos;ll question the rest.</em></h2><p>If you&apos;re facing a complex technical challenge, building an AI product from scratch, or bringing an existing system into production, I&apos;d love to hear what you&apos;re working on.</p><div className="contact-cta"><ContactActions /></div><p className="cta-note">A short description of your challenge is enough to start.</p></section>
      <footer className="site-footer shell"><span>gaddyh. © 2026</span><span>Based in Israel · Working worldwide</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
