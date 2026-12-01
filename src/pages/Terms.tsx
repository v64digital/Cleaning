import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Terms() {
  return (
    <section className="section">
      <div className="container content-narrow">
        <h1>Terms of use</h1>
        <p className="badge badge-warn" style={{ marginBottom: 'var(--space-6)' }}>Template — for owner / legal review</p>
        <p>Placeholder website terms for {business.name}. No jurisdiction is assumed.</p>
        <h2>Website purpose</h2>
        <p>This site provides information about cleaning services and a way to request contact. It does not form a contract for services.</p>
        <p style={{ marginTop: 'var(--space-8)' }}><Link to="/">Return home</Link></p>
      </div>
    </section>
  );
}
