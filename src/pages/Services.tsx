import { Link } from '../components/ui/Link';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { getEnabledServices } from '../config/services';

export function Services() {
  const enabled = getEnabledServices();
  return (
    <div className="page-services">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">What we offer</p>
          <h1>Cleaning services</h1>
          <p className="lead">Only services confirmed for publication are listed. Specialist offerings remain unpublished until the owner confirms them.</p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="card-grid">
            {enabled.map((s) => (
              <Link key={s.id} to={`/services/${s.slug}`} className="service-card glass">
                <div className="icon-wrap"><Icon name={s.icon as any} size={20} decorative /></div>
                <h3>{s.title}</h3>
                <p>{s.shortDescription}</p>
                <span className="card-link">Details <Icon name="arrow-right" size={14} decorative /></span>
              </Link>
            ))}
          </div>
          <div className="glass" style={{ padding: 'var(--space-6)', marginTop: 'var(--space-10)' }}>
            <h3>Looking for a specific service?</h3>
            <p className="text-muted" style={{ marginBottom: 'var(--space-4)' }}>
              Restroom, breakroom, window and other specialist services can be enabled once confirmed.
            </p>
            <Button to="/request-quote" variant="secondary" size="sm">Ask about a service</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
