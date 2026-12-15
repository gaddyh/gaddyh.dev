import type { Metadata } from "next";
import Link from "next/link";
import { GuardAgreementMatrix } from "../../components/guard-agreement-matrix";

export const metadata: Metadata = {
  title: "Echo Guard — Continuous Reliability in Practice",
  description: "A production AI reliability case study: disagreement-driven failure discovery, blind human review, statistically corrected quality estimates, and an approval-gated regression loop.",
};

const historicalResults = [
  ["Security analyzer", 68, 75],
  ["Exposure analyzer", 19, 28],
  ["Security judge", 287, 322],
  ["Exposure judge", 79, 114],
  ["Incident matcher", 17, 17],
] as const;

const repo = "https://github.com/gaddyh/echo-v2";
const architecture = repo + "/blob/main/docs/architecture/guard.md";
const evalDocs = repo + "/blob/main/tests/evaluation/guard/README.md";
const opsDocs = repo + "/blob/main/docs/operations/ops-center.md";

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

export default function EchoGuardCaseStudy() {
  return (
    <main className="case-study guard-study">
      <header className="site-header shell case-header">
        <Link href="/" className="wordmark" aria-label="Gaddy H homepage">gaddyh<span>.</span></Link>
        <Link className="back-link" href="/#work">← Back to work</Link>
        <Link className="nav-contact" href="/#contact">Contact ↗</Link>
      </header>

      <section className="case-hero shell">
        <span className="hero-kicker"><span className="kicker-line" /> CONTINUOUS RELIABILITY · CASE STUDY</span>
        <h1>Echo Guard</h1>
        <p className="case-dek">You label. <em>The system learns.</em></p>
        <div className="guard-story-intro">
          <p>Echo Guard is a WhatsApp-native child-safety system designed to identify situations that may warrant parental attention. I built the evaluation and reliability infrastructure around its AI decisions, from offline tests to production monitoring and human feedback.</p>
          <p>The challenge was not simply getting the model to work. It was building a system that could continuously surface potential failures, measure quality against human judgment, and turn verified mistakes into repeatable tests. This is my approach to Continuous Reliability (CR): extend evaluation-driven development into the lifetime of a production AI system.</p>
        </div>
        <div className="case-meta"><span>Role<br/><strong>End-to-end product &amp; evaluation engineering</strong></span><span>Focus<br/><strong>AI reliability · EDD · CR</strong></span><span>Engineering update<br/><strong>December 15, 2026</strong></span></div>
      </section>

      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">01 / PRODUCTION FAILURE DISCOVERY</span><h2>The judge tells me where to look.</h2></div>
        <div className="guard-story-grid">
          <div className="case-body">
            <p>Most production decisions have no immediate human label. A separate judge assesses the analyzer&apos;s decision using the same persisted conversation context and policy. I compare their binary decisions to locate potential false positives and false negatives.</p>
            <p>In this real aggregate snapshot, 257 of 258 pairs agreed. The one disagreement is the interesting case: the analyzer said false and the judge said true. It may be a missed event, or the judge may be wrong.</p>
            <p>From the matrix I can open an investigation, review the original context, both decisions and their evidence, and record human validation. Agreement is never presented as accuracy; even two agreeing models can both be wrong.</p>
          </div>
          <div className="guard-matrix-panel">
            <GuardAgreementMatrix />
          </div>
        </div>
        <p className="guard-source">Implementation: <Source href={opsDocs}>Ops Center and Guard Overview</Source>.</p>
      </section>

      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">02 / THE FEEDBACK ARCHITECTURE</span><h2>One system. Two distinct review paths.</h2></div>
        <div className="guard-loop" aria-label="Feedback architecture">
          <div className="guard-loop-node"><strong>Production decisions</strong><span>Analyzer + judge</span></div>
          <span className="guard-loop-arrow" aria-hidden="true">↓</span>
          <div className="guard-loop-node"><strong>Agreement matrix</strong><span>Four strata: TT, TF, FT, FF</span></div>
          <span className="guard-loop-arrow" aria-hidden="true">↓</span>
          <div className="guard-loop-branches">
            <article><h3>Investigate interesting cases</h3><p>See the complete model outputs and evidence. Correct a confirmed mistake or validate a decision.</p><strong>Regression candidates</strong></article>
            <article><h3>Sample for measurement</h3><p>Draw a stratified sample and capture the initial human verdict before revealing either model output.</p><strong>Quality estimates + regression candidates</strong></article>
          </div>
          <span className="guard-loop-arrow" aria-hidden="true">↓</span>
          <div className="guard-loop-node guard-loop-final"><strong>Human-approved Gold → full regression → validated release</strong><span>Only approved candidate material is exported for incorporation into the versioned Gold dataset.</span></div>
        </div>
        <div className="highlight-grid guard-compact-grid">
          <article><span className="highlight-line"/><h3>Discovery is intentionally selective.</h3><p>Investigating disagreements is an efficient way to find valuable examples, not an unbiased measurement of the population. Investigation labels are excluded from the statistical estimate.</p></article>
          <article><span className="highlight-line"/><h3>Measurement requires blinding.</h3><p>The representative queue selects all eligible pairs in the three any-true strata and a configurable fraction of false/false pairs (5% by default). It records inclusion probabilities. Prior exposure is excluded; later corrections do not replace the original blind label for estimation.</p></article>
          <article><span className="highlight-line"/><h3>Statistical correction, not judge-as-truth.</h3><p>Using observed counts and blind human labels in each stratum, the implemented post-stratified, PPI-equivalent estimator derives separate precision, recall, and other metrics for the analyzer and judge, with confidence intervals and review-coverage diagnostics.</p></article>
          <article><span className="highlight-line"/><h3>A durable regression path.</h3><p>Human validation from either review path immediately derives a candidate. Approval, canonical Gold incorporation, and full regression testing before a prompt change are deliberate gates. The system does not automatically rewrite its own prompts.</p></article>
        </div>
        <p className="guard-source">Implementation and assumptions: <Source href={architecture}>Guard architecture and quality estimation</Source>.</p>
      </section>

      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">03 / EVALUATION-DRIVEN DEVELOPMENT</span><h2>The dataset is the foundation.</h2></div>
        <div className="case-body guard-wide-copy"><p>One versioned canonical dataset expresses expected behavior as conversation checkpoints. The same reference material yields component-specific tests for Security, Exposure and Newsletter analyzers, their judges, and the incident matcher. Judges are tested independently with valid and deliberately corrupted analyzer outputs.</p><p>The contract is structured, so deterministic checks can distinguish decision errors from incorrect categories, roles, evidence, or operational failures. Model and prompt comparisons must use the same approved expectations, with repeated runs to characterize stochastic variation.</p></div>
        <div className="highlight-grid guard-compact-grid">
          <article><span className="highlight-line"/><h3>Explicit expectations</h3><p>Canonical labeled conversations, stable IDs, chronological checkpoints, privacy classifications, and deterministic scoring.</p></article>
          <article><span className="highlight-line"/><h3>Independent judges</h3><p>Generated judge variants challenge verdicts, evidence grounding and corrections without providing the Gold labels to the judge.</p></article>
          <article><span className="highlight-line"/><h3>Human-owned ground truth</h3><p>Approved production cases enrich regression coverage; versioned dataset sync protects reviewed expectations. A family of derived cases can test whether a fix generalizes beyond the seed failure.</p></article>
          <article><span className="highlight-line"/><h3>Release discipline</h3><p>Every prompt change must pass the full regression suite. Track prompt, model, dataset and code versions, compare accuracy and error patterns, and evaluate the judge separately.</p></article>
        </div>
        <p className="guard-source">Evaluation contract and runner: <Source href={evalDocs}>Guard evaluation reference</Source>.</p>
      </section>

      <section className="case-section shell">
        <div className="case-copy-grid"><div><span className="eyebrow">04 / PRODUCTION ENGINEERING</span><h2>As models get smarter, the architecture should get simpler.</h2></div><div className="case-body"><p>I moved the core analyzer contract to binary decisions, while keeping operational failures and missing information distinct from negative decisions. The current bounded-window architecture processes up to 40 new messages in chronological windows of up to 50 messages, within one local day.</p><p>Deterministic routing, durable checkpoints and per-chat locking control execution. Three specialized analyzers cover distinct use cases: Security, Exposure and one-way Newsletter channels. Prompt-cache telemetry, per-component costs and latency make efficiency measurable without treating lower spend as a substitute for quality.</p></div></div>
        <p className="guard-source"><Source href={architecture}>Architecture</Source> · <Source href={opsDocs}>Operational observability</Source>.</p>
      </section>

      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">05 / HOW IT STARTED</span><h2>A missed event changed the architecture.</h2></div>
        <div className="case-body guard-wide-copy"><p>A real group-chat miss challenged an earlier Exposure benchmark. Expanding the evaluation to cover harder multi-message cases reduced the pass rate from a reported 89% to 67.9% (19 of 28 checks). A subsequent targeted evaluation of a dedicated multi-message analyzer reported 79% on difficult cases. These are different scopes, not a controlled before-and-after result.</p><p>The lesson was that improving a score is not the same as improving the test. A more demanding benchmark can expose a weakness even if the original results still look good.</p></div>
        <details className="guard-history">
          <summary>December 4 benchmark: 556 checks across five suites (historical)</summary>
          <p>One complete gpt-6-luna run, full-contract scoring, 86 failed checks. This is historical development evidence, not a current production accuracy claim or the size of the current suite.</p>
          <div className="highlight-grid guard-compact-grid">{historicalResults.map(([name,passed,total]) => <article key={name}><span className="highlight-line"/><h3>{(passed/total*100).toFixed(1)}%</h3><strong>{name}</strong><p>{passed} / {total} full-contract passes</p><progress aria-label={name + " historical full-contract pass rate"} value={passed} max={total}/></article>)}</div>
          <p>Judges also failed: invalid evidence references, incorrect verdicts and incorrect failure classifications. A separate earlier Security Judge smoke test rejected a Gold-valid answer (<Source href={repo + "/pull/153"}>documented experiment</Source>). The tri-state analyzer contract used then has since been replaced with a binary decision contract.</p>
          <p><Source href={repo + "/blob/main/tests/evaluation/guard/BASELINE.md"}>Historical benchmark and experiment references</Source>.</p>
        </details>
      </section>

      <section className="case-section shell">
        <div className="case-copy-grid"><div><span className="eyebrow">EVIDENCE &amp; LIMITS</span><h2>Know what the evidence supports.</h2></div><div className="case-body"><p>The snapshot is an agreement count, not proof of safety or verified accuracy. The estimator requires genuinely blind human labels, sufficient coverage, and representative reviewed units within each stratum; with incomplete review its estimates are preliminary, and with no blind labels it reports no estimate. No production accuracy result is claimed here.</p><p>Current Gold examples are development cases, not an independent holdout. Adding a held-out evaluation population is a next step, not a completed capability. No private conversations or identifiable production records are reproduced on this page.</p></div></div>
      </section>
      <section className="case-footer shell"><Link className="text-link" href="/#work">← Back to selected work</Link><h2>Mind the drift.<br/><em>Build a system that learns.</em></h2><p>An AI Reliability Audit applies this approach to your critical workflows in 5–7 working days.</p><Link className="contact-link" href="/#audit">Explore the AI Reliability Audit ↗</Link></section>
    </main>
  );
}
