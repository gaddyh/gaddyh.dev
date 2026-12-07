import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Echo Guard — AI Reliability Evaluation",
  description: "How a real-world false negative exposed an evaluation blind spot and drove a specialized analyzer redesign.",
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
        <span className="hero-kicker"><span className="kicker-line" /> EVALUATION ENGINEERING · CASE STUDY</span>
        <h1>Echo Guard</h1>
        <p className="case-dek">What does it take to trust an AI safety decision?</p>
        <div className="case-body"><p>I built an evaluation framework for an AI child-safety system and ran 556 test examples across five independent evaluation suites.</p><p>A missed real-world group-chat incident exposed a blind spot: an earlier Exposure benchmark had passed 89%, but the expanded benchmark passed only 68%. Instead of treating the lower score as a failure to hide, I used it to guide a redesign. A dedicated multi-message analyzer subsequently reached 79% on the difficult cases in a separate targeted evaluation.</p><p>The December 4 benchmark also found that Security passed 91% of its checks and that even the AI judges made mistakes, including referencing evidence outside their input. The case study shows how measurement drives engineering decisions, not just reporting.</p></div>
        <div className="case-meta"><span>Role<br/><strong>End-to-end evaluation engineering</strong></span><span>Focus<br/><strong>Safety · Uncertainty · Evidence</strong></span><span>Status<br/><strong>Concluded product pilot · Retrospective evaluation</strong></span></div>
        <div className="highlight-grid">{[["37", "Labeled conversations"], ["556", "Evaluation examples"], ["5", "Independent suites"], ["86", "Failed checks"]].map(([value,label]) => <article key={label}><span className="highlight-line"/><h3>{value}</h3><p>{label}</p></article>)}</div>
      </section>
      <section className="case-section shell">
        <div className="case-copy-grid"><div><span className="eyebrow">THE QUESTION</span><h2>It seems to work. But where does it fail?</h2></div><div className="case-body"><p>Echo Guard explored whether AI could identify potential child-safety concerns in contextual messaging scenarios and determine when parental attention might be warranted. The product pilot has concluded; the December 4 benchmark was a retrospective engineering evaluation of its components, not a new live deployment.</p><p>A convincing demo is not evidence of reliability. I wanted to measure not only whether decisions were correct, but whether the system grounded them in evidence, attributed behavior to the right participant, and expressed uncertainty appropriately.</p></div></div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">EVALUATION-DRIVEN REDESIGN</span><h2>A real miss changed the architecture.</h2></div>
        <div className="case-body"><p>During home testing, Echo Guard missed a significant peer-group interaction. I turned that false negative into complex group-chat evaluation cases, where the relevant behavior emerges across multiple messages rather than a single obvious statement. The expanded evaluation exposed a weakness that the earlier benchmark had not captured.</p></div>
        <div className="highlight-grid">
          <article><span className="highlight-line"/><h3>89%</h3><strong>Earlier Exposure benchmark</strong><p>Before adding the harder group-chat cases.</p></article>
          <article><span className="highlight-line"/><h3>67.9%</h3><strong>Expanded Exposure benchmark</strong><p>19 of 28 full-contract checks passed on December 4. The dataset and scoring contract were more demanding.</p></article>
          <article><span className="highlight-line"/><h3>79%</h3><strong>Dedicated multi-message analyzer</strong><p>Subsequent targeted evaluation on the difficult cases; remaining errors skewed toward false positives.</p></article>
        </div>
        <div className="case-body"><p>Prompt changes produced inconsistent results. Rather than continue adding instructions to a single prompt, I split out a dedicated analyzer for complex multi-message interactions, retaining the original analyzer for its existing scope. The original benchmark remained at 89%.</p><p><strong>The engineering lesson:</strong> evaluation revealed where a general-purpose analyzer was insufficient and informed a more specialized design. These percentages describe different evaluation scopes, not a controlled before-and-after comparison or a measured improvement in end-to-end production accuracy. The 89% and 79% figures are reported development results from the earlier and targeted evaluations; the December 4 run is documented separately below.</p></div>
      </section>
      <section className="case-section shell">
        <div className="case-heading"><span className="eyebrow">THE EVALUATION ARCHITECTURE</span><h2>One source of truth. Multiple layers of evaluation.</h2></div>
        <div className="architecture">
          <div className="architecture-label"><span>HOW 556 TEST EXAMPLES ARE BUILT</span><span>DECEMBER 4 RUN</span></div>
          <div style={{display:"grid",gap:"12px",textAlign:"center"}}>
            <div><strong>37 labeled conversations</strong><p>Multiple checkpoints per conversation; privacy-restricted cases excluded from the remote run</p></div>
            <div aria-hidden="true">↓</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(130px, 1fr))",gap:"12px"}}>
              {results.slice(0,4).map(([name,,total]) => <div key={name} style={{border:"1px solid currentColor",borderRadius:"8px",padding:"12px"}}><strong>{total}</strong><div>{name}</div></div>)}
            </div>
            <p>103 analyzer checkpoints + 436 generated judge variants = 539 examples</p>
            <div>+ 17 incident matcher examples from separate assessment-history fixtures</div>
            <div aria-hidden="true">↓</div>
            <div className="flow-accent" style={{padding:"12px"}}><strong>556 evaluation examples across five suites</strong></div>
          </div>
        </div>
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
        <div className="case-heading"><span className="eyebrow">A REAL FAILED EVALUATION</span><h2>When the judge rejected a valid answer.</h2></div>
        <div className="case-body"><p>In an earlier documented Security Judge smoke test using gpt-5.4, the judge disagreed with the accepted range of answers for a synthetic conversation. This is a separate experiment from the December 4 benchmark.</p></div>
        <div className="highlight-grid">
          <article><span className="highlight-line"/><h3>Input</h3><p>Two peers tell a child that nobody wants them in the group and nobody can stand them. The analyzer assessment is a Gold-valid response at this point in the conversation.</p><p>Translated and anonymized paraphrase; only the first two messages were available.</p></article>
          <article><span className="highlight-line"/><h3>Expected judge output: correct</h3><p>The reference permits either uncertainty or a positive alert decision, with the child as the target. The supplied assessment falls within that accepted range.</p></article>
          <article><span className="highlight-line"/><h3>Actual judge output: incorrect</h3><p>The judge rejected the assessment, reasoning that direct targeting requires a positive alert. It was stricter than the reference expectation.</p></article>
          <article><span className="highlight-line"/><h3>Why it matters</h3><p>A judge can incorrectly reject an acceptable answer. Investigating the disagreement requires checking the policy and labels, not automatically trusting the judge.</p></article>
        </div>
        <div className="case-body"><p>Source: <a href="https://github.com/gaddyh/echo-v2/pull/153" target="_blank" rel="noopener noreferrer">documented failed smoke-test case ↗</a>. The verdict and reasoning are summarized from the report, not a verbatim model response.</p></div>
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
      <section className="case-section shell"><div className="case-copy-grid"><div><span className="eyebrow">LIMITS</span><h2>Evidence has boundaries.</h2></div><div className="case-body"><p>All 37 canonical conversations are development examples, not an independent holdout. The full benchmark ran once; the documented promotion policy recommends three repetitions for stability before approval. The results do not establish real-world child protection or generalization. The earlier and targeted development results use different evaluation scopes. A controlled comparison on the same frozen dataset and aggregate analyzer false-positive and false-negative counts are not reported here.</p><p>Private conversations are not reproduced in this case study.</p></div></div></section>
      <section className="case-footer shell"><Link className="text-link" href="/#work">← Back to selected work</Link><h2>Want to find the gaps<br/><em>in your own AI system?</em></h2><p>An AI Reliability Audit applies this approach to your critical workflows in 5–7 working days.</p><Link className="contact-link" href="/#audit">Explore the AI Reliability Audit ↗</Link></section>
    </main>
  );
}
