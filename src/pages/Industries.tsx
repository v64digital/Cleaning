import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

const industries = [
  { title: 'Offices & corporate', text: 'Workstations, meeting rooms, reception and shared spaces.' },
  { title: 'Healthcare', text: 'Publish only when capability and procedures are confirmed by the owner.' },
  { title: 'Education', text: 'Classrooms, corridors and common areas — confirm before publishing claims.' },
  { title: 'Retail', text: 'Sales floor, entrances and public areas when confirmed.' },
  { title: 'Hospitality', text: 'Guest-facing and back-of-house conversations when confirmed.' },
  { title: 'Industrial & warehouse', text: 'Floors, break areas and offices when confirmed.' },
  { title: 'Property management', text: 'Lobbies, elevators, restrooms and common areas when confirmed.' },
  { title: 'Fitness', text: 'Changing rooms, equipment zones and floors when confirmed.' },
];

export function Industries() {
  return (
    <section className="section">
      <div className="container">
        <p className="hero-eyebrow">Facilities</p>
        <h1>Industries we discuss</h1>
        <p className="lead">
          Facility type influences cleaning priorities. Categories below are conversation starters —
          final capability is confirmed by the owner before any claims of specialised compliance.
        </p>
        <div className="card-grid" style={{ marginTop: 'var(--space-8)' }}>
          {industries.map((ind) => (
            <div key={ind.title} className="service-card glass">
              <div className="icon-wrap"><Icon name="building" size={20} decorative /></div>
              <h3>{ind.title}</h3>
              <p>{ind.text}</p>
            </div>
          ))}
        </div>
        <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
          <h2>Tell us about your facility</h2>
          <Button to="/request-quote" icon="quote">Request a Quote</Button>
        </div>
      </div>
    </section>
  );
}
