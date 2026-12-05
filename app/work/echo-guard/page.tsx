import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Echo Guard — AI Reliability Evaluation",
  description: "A safety-classification pilot: measured failure modes, golden datasets, independent judges and regression testing.",
};

const results = [
  ["6 / 9", "Exposure analyzer", "Expected outcomes matched · 66.7%"],
  ["10 / 14", "Child safety analyzer", "Decision and role expectations matched · 71.4%"],
  ["10 / 12", "Evidence constraints", "Checks passed · 83.3%"],
];

const failures = [
  ["Missed safety concern", "Two adult-contact scenarios returned a negative exposure decision despite a positive expected outcome."],
  ["Uncertainty mismatch", "One exposure case expected false but returned null. A negative decision and insufficient evidence are not interchangeable."],
  ["Participant attribution", "One child-safety case classified the monitored child as the target rather than a participant."],
];

export default function EchoGuardCaseStudy() {
  return (
    <main className="case-study">
      <header className="site-header shell case-header">
        <Link href="/" className="wordmark" aria-label="Gaddy H homepage">gaddyh<span>.</span></Link>
        <Link className="back-link" href="/#work">← Back to work</Link>
        <Link className="nav-contact" href="/#contact">Contact ↗</Link>
      </header>
      <section className="case-hero shell">
        <span className="hero-kicker"><span className="kicker-line" /> EVALUATION ENGINEERING · PILOT</span>
        <h1>Echo Guard</h1>
        <p className="case-dek">Finding where a safety classifier fails before users do.</p>
        <div className="case-meta"><span>Role<br/><strong>End-to-end evaluation engineering</strong></span><span>Focus<br/><strong>Safety · Uncertainty · Evidence</strong></span><span>Status<br/><strong>Historical pilot case study</strong></span></div>
      </section>
      <section className="case-section shell">
        <div className="case-copy-grid"><div><span className="eyebrow">THE QUESTION</span><h2>It seems to work. But where does it fail?</h2></div><div className="case-body"><p>Echo Guard explored whether AI could identify potential child-safety concerns in contextual messaging scenarios and determine when parental attention might be warranted.</p><p>A convincing demo is not evidence of reliability. I wanted to measure not only whether decisions were correct, but whether the system grounded them in evidence, attributed behavior to the right participant, and expressed uncertainty appropriately.</p></div></div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">THE EVALUATION ARCHITECTURE</span><h2>One source of truth. Multiple layers of evaluation.</h2></div>
        <div className="architecture"><div className="architecture-label"><span>EVALUATION-DRIVEN DEVELOPMENT</span><span>CONCEPTUAL FLOW</span></div><div className="architecture-flow"><div><b>Canonical dataset</b><small>Labeled scenarios</small></div><i>→</i><div><b>Component suites</b><small>Analyzers · Judges · Events</small></div><i>→</i><div className="flow-accent"><b>Evaluation</b><small>Expected vs. actual</small></div><i>→</i><div><b>Review &amp; regressions</b><small>Feed failures back</small></div></div></div>
        <div className="highlight-grid">
          <article><span className="highlight-line"/><h3>Canonical golden dataset</h3><p>Maintain labeled scenarios and expected behavior centrally, then generate component-specific evaluation datasets.</p></article>
          <article><span className="highlight-line"/><h3>Context-aware testing</h3><p>Measure decisions, participant roles, uncertainty and evidence constraints rather than relying on binary classification alone.</p></article>
          <article><span className="highlight-line"/><h3>Independent judges</h3><p>Separate analyzer decisions from their evaluation, and test judge behavior against labeled expectations.</p></article>
          <article><span className="highlight-line"/><h3>Feedback infrastructure</h3><p>Connect assessment review, annotation queues and parent feedback to the process of identifying future regression cases.</p></article>
        </div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">MEASURED FINDINGS · DECEMBER 2, 2026</span><h2>The evaluation found real gaps.</h2></div>
        <div className="highlight-grid">{results.map(([value,name,detail])=><article key={name}><span className="highlight-line"/><h3>{value}</h3><strong>{name}</strong><p>{detail}</p></article>)}</div>
        <div className="case-body"><p>Historical peer-safety evaluation using gpt-6-luna. These are distinct checks with different denominators, not a combined accuracy score or a current production benchmark.</p></div>
        <div className="highlight-grid">{failures.map(([name,detail])=><article key={name}><span className="highlight-line"/><h3>{name}</h3><p>{detail}</p></article>)}</div>
      </section>
      <section className="case-section shell"><div className="case-copy-grid"><div><span className="eyebrow">THE LOOP</span><h2>Turn every understood failure into a repeatable test.</h2></div><div className="case-body"><p>Reproduce the failure, distinguish model errors from context or labeling problems, define the expected behavior, and add the case to the regression suite. Then rerun the relevant evaluations after changes.</p><p>The objective is to detect regressions rather than assume a prompt change has made the system better.</p></div></div></section>
      <section className="case-section shell"><div className="case-copy-grid"><div><span className="eyebrow">LIMITS</span><h2>Evidence has boundaries.</h2></div><div className="case-body"><p>This was a small, targeted pilot evaluation, not a representative estimate of real-world safety performance. The results do not establish that the system can reliably protect children. No comparable before-and-after benchmark or aggregate false-positive and false-negative rates are reported here.</p><p>Private conversations are not reproduced in this case study.</p></div></div></section>
      <section className="case-footer shell"><Link className="text-link" href="/#work">← Back to selected work</Link><h2>Want to find the gaps<br/><em>in your own AI system?</em></h2><p>An AI Reliability Audit applies this approach to your critical workflows in 5–7 working days.</p><Link className="contact-link" href="/#audit">Explore the AI Reliability Audit ↗</Link></section>
    </main>
  );
}
