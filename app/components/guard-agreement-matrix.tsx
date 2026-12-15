// Published aggregate snapshot supplied by the site owner on 15 December 2026.
// Not a live dashboard or a human-labeled accuracy measurement.
const snapshot = { tt: 11, tf: 0, ft: 1, ff: 246 };
const total = snapshot.tt + snapshot.tf + snapshot.ft + snapshot.ff;
const agreement = ((snapshot.tt + snapshot.ff) / total * 100).toFixed(1);

export function GuardAgreementMatrix() {
  return (
    <figure className="guard-matrix">
      <table aria-label="Analyzer and judge binary decision agreement">
        <thead>
          <tr><th scope="col">Analyzer ↓ / Judge →</th><th scope="col">True</th><th scope="col">False</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">True</th><td className="guard-agree">{snapshot.tt}</td><td className="guard-disagree">{snapshot.tf}</td></tr>
          <tr><th scope="row">False</th><td className="guard-disagree guard-focus">{snapshot.ft}</td><td className="guard-agree">{snapshot.ff}</td></tr>
        </tbody>
      </table>
      <figcaption>{total} paired production evaluations · {agreement}% agreement · 15 Dec 2026 snapshot, not live. Agreement is not accuracy.</figcaption>
    </figure>
  );
}
