import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

const steps = [
  { title: 'Initial conversation', text: 'Share facility type, challenges and goals.' },
  { title: 'Information gathering', text: 'Walkthrough or detailed notes on areas and access.' },
  { title: 'Scope and priorities', text: 'Agree what matters most for your building.' },
  { title: 'Proposed cleaning plan', text: 'A clear plan once scope is understood (owner-defined process).' },
  { title: 'Scheduling and access', text: 'Coordinate service windows and building access.' },
  { title: 'Service delivery', text: 'Deliver the agreed plan with clear communication.' },
  { title: 'Review and adjustments', text: 'Feedback loop to refine priorities over time.' },
];

export function Process() {
  return (
    <div className="page-process">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">How it works</p>
          <h1>Our process</h1>
          <p className="lead">
            A typical engagement can include the steps below. Formal procedures are confirmed by the owner
            and not presented as guaranteed company policy until approved.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <ol className="process-detail">
            {steps.map((s, i) => (
              <li key={i} className="glass">
                <span className="step-num">{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
            <h2>Start with a quote request</h2>
            <div className="hero-actions">
              <Button to="/request-quote" icon="quote">Request a Quote</Button>
              <a href={business.phoneHref} className="btn btn-secondary">
                <Icon name="phone" size={18} decorative />{business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
