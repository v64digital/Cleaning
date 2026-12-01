import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';
import { getEnabledServices } from '../config/services';

export function Home() {
  const services = getEnabledServices().slice(0, 6);
  return (
    <>
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span className="orange-dot" aria-hidden="true" />Commercial cleaning</p>
            <h1>A cleaner workplace. A better everyday.</h1>
            <p className="hero-lead">
              Freedom Cleaning provides commercial cleaning shaped around the way your facility works.
              Share your building type and priorities — we discuss a practical cleaning plan together.
            </p>
            <div className="hero-actions">
              <Button to="/request-quote" size="lg" icon="quote">Request a Quote</Button>
              <Button to="/services" variant="secondary" size="lg">Explore Services</Button>
            </div>
            <div className="hero-quick">
              <a href={business.phoneHref} className="quick-link">
                <Icon name="phone" size={18} decorative />{business.phoneDisplay}
              </a>
              <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="quick-link">
                <Icon name="whatsapp" size={18} decorative />{business.whatsappDisplay}
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="img-placeholder glass-strong" role="img" aria-label="Commercial cleaning photo">
              <img src="/images/commercial-cleaning-hero.jpg" alt="" loading="eager" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>How we approach your facility</h2>
            <p className="text-muted">Principles — not unverified metrics or guarantees.</p>
          </div>
          <div className="card-grid">
            {[
              { icon: 'clipboard' as const, title: 'A plan built around your space', text: 'Scope discussion starts with how your building is used.' },
              { icon: 'clock' as const, title: 'Consistent routines', text: 'Clear priorities and repeatable cleaning conversations.' },
              { icon: 'users' as const, title: 'Clear communication', text: 'Straightforward updates on what matters most.' },
            ].map((c) => (
              <div key={c.title} className="service-card glass">
                <div className="icon-wrap"><Icon name={c.icon} size={22} decorative /></div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Services</h2>
            <p className="text-muted">Confirmed service categories. Others appear when the owner verifies them.</p>
          </div>
          <div className="card-grid">
            {services.map((s) => (
              <Link key={s.id} to={`/services/${s.slug}`} className="service-card glass">
                <div className="icon-wrap"><Icon name={s.icon as any} size={20} decorative /></div>
                <h3>{s.title}</h3>
                <p>{s.shortDescription}</p>
                <span className="card-link">Details <Icon name="arrow-right" size={14} decorative /></span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
            <Button to="/services" variant="secondary">All services</Button>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="glass glass-strong about-preview">
            <h2>About Freedom Cleaning</h2>
            <p>
              We focus on clear scope, consistent routines and professional communication.
              Company history, team details and credentials appear once confirmed by the owner.
            </p>
            <Button to="/about" variant="secondary" size="sm">Our approach</Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="final-cta glass-strong">
            <h2>Let&apos;s build a cleaning plan around your facility</h2>
            <p>Request a quote or reach out by phone or WhatsApp.</p>
            <div className="hero-actions">
              <Button to="/request-quote" size="lg" icon="quote">Request a Quote</Button>
              <a href={business.phoneHref} className="btn btn-secondary btn-lg">
                <Icon name="phone" size={18} decorative />Call {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
