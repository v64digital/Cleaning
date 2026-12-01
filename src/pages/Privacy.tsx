import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Privacy() {
  return (
    <section className="section">
      <div className="container content-narrow">
        <h1>Privacy policy</h1>
        <p className="badge badge-warn" style={{ marginBottom: 'var(--space-6)' }}>Template — for owner / legal review</p>
        <p>Placeholder privacy template for {business.name}. Review and complete with your legal adviser.</p>
        <h2>What we collect</h2>
        <p>When you contact us by phone, WhatsApp or the quote form, you provide the information you choose to share. This website does not currently transmit form data to a server.</p>
        <h2>How we use it</h2>
        <p>Contact details are used only to respond to your enquiry unless you agree otherwise.</p>
        <p style={{ marginTop: 'var(--space-8)' }}><Link to="/">Return home</Link></p>
      </div>
    </section>
  );
}
