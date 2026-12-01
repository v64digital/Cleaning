import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';
import { getServiceBySlug, getEnabledServices } from '../config/services';

interface Props { slug: string; }

const serviceImages: Record<string, string> = {
  'commercial-cleaning': '/images/commercial-cleaning-hero.jpg',
  janitorial: '/images/janitorial-service.jpg',
  'office-cleaning': '/images/office-cleaning.jpg',
  'floor-care': '/images/floor-care.jpg',
  'carpet-cleaning': '/images/carpet-cleaning.jpg',
  disinfection: '/images/disinfection-service.jpg',
  'day-porter': '/images/commercial-cleaning-hero.jpg',
  'post-construction': '/images/post-construction-cleaning.jpg',
};

export function ServiceDetail({ slug }: Props) {
  const service = getServiceBySlug(slug);
  if (!service) {
    return (
      <section className="section">
        <div className="container">
          <h1>Service not found</h1>
          <p>This service is not available or has not been confirmed yet.</p>
          <Button to="/services" variant="secondary">All services</Button>
        </div>
      </section>
    );
  }
  const related = getEnabledServices().filter((s) => s.id !== service.id).slice(0, 3);
  return (
    <div className="page-service-detail">
      <section className="section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron-right" size={14} decorative />
            <Link to="/services">Services</Link>
            <Icon name="chevron-right" size={14} decorative />
            <span aria-current="page">{service.title}</span>
          </nav>
          <div className="service-hero">
            <div className="icon-wrap large"><Icon name={service.icon as any} size={28} decorative /></div>
            <h1>{service.title}</h1>
            <p className="lead">{service.shortDescription}</p>
            <div className="hero-actions">
              <Button to="/request-quote" icon="quote">Request a Quote</Button>
              <a href={business.phoneHref} className="btn btn-secondary">
                <Icon name="phone" size={18} decorative /> Call
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container content-narrow">
          <div className="img-placeholder" style={{ marginBottom: 'var(--space-8)' }} role="img" aria-label={`${service.title} photo`}>
            <img src={serviceImages[service.slug] ?? '/images/commercial-cleaning-hero.jpg'} alt="" loading="lazy" />
          </div>
          {service.points.length > 0 && (
            <div className="glass" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
              <h2>What we can discuss</h2>
              <ul className="check-list">
                {service.points.map((p) => (
                  <li key={p}><Icon name="check" size={16} decorative />{p}</li>
                ))}
              </ul>
              <p className="form-hint" style={{ marginTop: 'var(--space-4)' }}>
                Final scope is confirmed for each facility. Claims require owner approval.
              </p>
            </div>
          )}
          {related.length > 0 && (
            <div>
              <h2>Related services</h2>
              <div className="card-grid" style={{ marginTop: 'var(--space-4)' }}>
                {related.map((s) => (
                  <Link key={s.id} to={`/services/${s.slug}`} className="service-card glass">
                    <h3>{s.title}</h3>
                    <p>{s.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
