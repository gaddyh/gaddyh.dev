import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Echo Guard — AI Reliability Evaluation",
  description: "A safety-classification pilot: measured failure modes, golden datasets, independent judges and regression testing.",
};

const results = [
  ["Security analyzer", 68, 75],
  ["Exposure analyzer", 19, 28],
  ["Security judge", 287, 322],
  ["Exposure judge", 79, 114],
  ["Incident matcher", 17, 17],
] as const;

const failures = [
  ["Invalid evidence references", "10 Security Judge runs cited message IDs outside the supplied input and were rejected by deterministic validation. These are counted as execution failures, not verdict mismatches."],
  ["Incorrect verdicts", "15 of the 114 Exposure Judge examples returned an incorrect verdict."],
  ["Incorrect failure classification", "20 additional Exposure Judge examples missed the expected failure category despite matching the verdict."],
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
        <p className="case-dek">What does it take to trust an AI safety decision?</p>
        <div className="case-meta"><span>Role<br/><strong>End-to-end evaluation engineering</strong></span><span>Focus<br/><strong>Safety · Uncertainty · Evidence</strong></span><span>Status<br/><strong>Historical pilot case study</strong></span></div>
        <div className="highlight-grid">{[["37", "Canonical scenarios"], ["556", "Evaluation examples"], ["5", "Independent suites"], ["86", "Full-contract failures"]].map(([value,label]) => <article key={label}><span className="highlight-line"/><h3>{value}</h3><p>{label}</p></article>)}</div>
      </section>
      <section className="case-section shell">
        <div className="case-copy-grid"><div><span className="eyebrow">THE QUESTION</span><h2>It seems to work. But where does it fail?</h2></div><div className="case-body"><p>Echo Guard explored whether AI could identify potential child-safety concerns in contextual messaging scenarios and determine when parental attention might be warranted.</p><p>A convincing demo is not evidence of reliability. I wanted to measure not only whether decisions were correct, but whether the system grounded them in evidence, attributed behavior to the right participant, and expressed uncertainty appropriately.</p></div></div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">THE EVALUATION ARCHITECTURE</span><h2>One source of truth. Multiple layers of evaluation.</h2></div>
        <div className="architecture"><div className="architecture-label"><span>EVALUATION-DRIVEN DEVELOPMENT</span><span>CONCEPTUAL FLOW</span></div><div className="architecture-flow"><div><b>Canonical dataset</b><small>Labeled scenarios</small></div><i>→</i><div><b>Component suites</b><small>Analyzers · Judges · Events</small></div><i>→</i><div className="flow-accent"><b>Evaluation</b><small>Expected vs. actual</small></div><i>→</i><div><b>Review &amp; regressions</b><small>Feed failures back</small></div></div></div>
        <div className="highlight-grid">
          <article><span className="highlight-line"/><h3>Canonical golden dataset</h3><p>37 conversations with 82 Security-labeled and 29 Exposure-labeled checkpoints. The local Gold contains 29 synthetic, 4 reconstructed and 4 pseudonymized real scenarios; restricted cases are excluded from the remote benchmark.</p></article>
          <article><span className="highlight-line"/><h3>Context-aware testing</h3><p>Evaluate chronological message prefixes without future leakage. Score decisions, participant roles and evidence constraints against explicit expectations.</p></article>
          <article><span className="highlight-line"/><h3>Independent judges</h3><p>Generate correct and deliberately corrupted analyzer outputs, then evaluate the judges independently. Judges see the production context and policy, but never the Gold labels or corruption metadata.</p></article>
          <article><span className="highlight-line"/><h3>Feedback infrastructure</h3><p>A durable review workflow connects negative parent feedback to human annotation and candidate export. Only approved examples become scored Gold; feedback is never an automatic label.</p></article>
        </div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">FULL-DATASET BENCHMARK · DECEMBER 4, 2026</span><h2>556 evaluations. 86 failures worth investigating.</h2></div>
        <div className="case-body"><p>One complete run of all five LangSmith datasets using gpt-6-luna. Full-contract scoring measures all applicable expectations, including decisions, evidence, roles and execution success. This is a candidate baseline pending human review, not a production accuracy estimate.</p></div>
        <div className="highlight-grid">{results.map(([name,passed,total]) => <article key={name}><span className="highlight-line"/><h3>{(passed/total*100).toFixed(1)}%</h3><strong>{name}</strong><p>{passed} / {total} full-contract passes</p><progress aria-label={name + " full-contract pass rate"} value={passed} max={total} style={{width:"100%",accentColor:"currentColor"}}/></article>)}</div>
        <div className="case-heading"><span className="eyebrow">FAILURE ANALYSIS</span><h2>Even the judges need evaluation.</h2></div>
        <div className="highlight-grid">{failures.map(([name,detail])=><article key={name}><span className="highlight-line"/><h3>{name}</h3><p>{detail}</p></article>)}</div>
        <div className="case-body"><p>Source: <a href="https://github.com/gaddyh/echo-v2/blob/main/tests/evaluation/guard/BASELINE.md" target="_blank" rel="noopener noreferrer">documented benchmark and experiment references ↗</a>.</p></div>
      </section>
      <section className="case-section shell">
        <div className="case-copy-grid"><div><span className="eyebrow">EVALUATING THE EVALUATION</span><h2>Uncertainty is a valid answer, not a missing label.</h2></div><div className="case-body"><p>The previous Exposure harness skipped expected null outcomes. I corrected the contract to distinguish four states: true, false, null (genuine uncertainty), and absent (unlabeled). A deterministic regression test now checks that expected uncertainty is scored.</p><p>In a synthetic humiliation scenario, the expected decision evolves from false to null to true as evidence arrives. Later positive Exposure checkpoints require references to two specific evidence messages. This tests both timing and grounding without exposing private conversations.</p></div></div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">REPRODUCIBILITY</span><h2>Make every experiment traceable.</h2></div>
        <div className="highlight-grid">
          <article><span className="highlight-line"/><h3>Versioned experiments</h3><p>Record model, reasoning effort, prompt hash, dataset version, Git SHA, evaluation contract, repetitions, latency and token usage where reported.</p></article>
          <article><span className="highlight-line"/><h3>Controlled dataset sync</h3><p>Stable example IDs, content-hash change detection, idempotent synchronization, frozen exports and protection for human-reviewed examples.</p></article>
          <article><span className="highlight-line"/><h3>Deterministic scoring</h3><p>Compare model outputs against explicit expectations in Python. Each of the five suites executes its production component independently.</p></article>
          <article><span className="highlight-line"/><h3>Human promotion gate</h3><p>Compare changes on the same frozen dataset. A new baseline becomes authoritative only after deliberate human review.</p></article>
        </div>
      </section>
      <section className="case-section shell"><div className="case-copy-grid"><div><span className="eyebrow">THE LOOP</span><h2>Turn every understood failure into a repeatable test.</h2></div><div className="case-body"><p>Reproduce the failure, distinguish model errors from context or labeling problems, define the expected behavior, and add the case to the regression suite. Then rerun the relevant evaluations after changes.</p><p>The objective is to detect regressions rather than assume a prompt change has made the system better.</p></div></div></section>
      <section className="case-section shell"><div className="case-copy-grid"><div><span className="eyebrow">LIMITS</span><h2>Evidence has boundaries.</h2></div><div className="case-body"><p>All 37 canonical conversations are development examples, not an independent holdout. The full benchmark ran once; the documented promotion policy recommends three repetitions for stability before approval. The results do not establish real-world child protection or generalization. Comparable before-and-after results and aggregate analyzer false-positive and false-negative counts are not reported here.</p><p>Private conversations are not reproduced in this case study.</p></div></div></section>
      <section className="case-footer shell"><Link className="text-link" href="/#work">← Back to selected work</Link><h2>Want to find the gaps<br/><em>in your own AI system?</em></h2><p>An AI Reliability Audit applies this approach to your critical workflows in 5–7 working days.</p><Link className="contact-link" href="/#audit">Explore the AI Reliability Audit ↗</Link></section>
    </main>
  );
}
