import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

export function About() {
  return (
    <div className="page-about">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">About us</p>
          <h1>About Freedom Cleaning</h1>
          <p className="lead">
            Freedom Cleaning is focused on commercial cleaning shaped around how facilities operate.
            Detailed history, team bios and credentials are published only when the owner supplies verified information.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="glass glass-strong" style={{ padding: 'var(--space-8)' }}>
            <h2>Our approach</h2>
            <p>We prioritise clear scope, consistent routines and straightforward communication. Draft values below are for owner review.</p>
            <ul className="check-list">
              <li><Icon name="check" size={18} decorative /><span>Understand how the facility is used</span></li>
              <li><Icon name="check" size={18} decorative /><span>Agree priorities before work begins</span></li>
              <li><Icon name="check" size={18} decorative /><span>Communicate clearly and refine as needed</span></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <h2>Team</h2>
          <div className="empty-state glass">
            <Icon name="users" size={36} decorative />
            <p>Team names, photos and bios appear once confirmed by the owner.</p>
          </div>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="final-cta glass">
            <h2>Get in touch</h2>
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
