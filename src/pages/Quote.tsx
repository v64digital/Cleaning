import { useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

type Step = 1 | 2 | 3 | 4;

interface FormData {
  facilityType: string;
  size: string;
  challenges: string;
  frequency: string;
  name: string;
  phone: string;
  email: string;
  preferredContact: string;
  consent: boolean;
}

const initial: FormData = {
  facilityType: '', size: '', challenges: '', frequency: 'discuss',
  name: '', phone: '', email: '', preferredContact: 'phone', consent: false,
};

export function Quote() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [ready, setReady] = useState(false);

  const update = (field: keyof FormData, value: string | boolean) => {
    setData((d) => ({ ...d, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (s: Step): boolean => {
    const next: typeof errors = {};
    if (s === 1 && !data.facilityType.trim()) next.facilityType = 'Please select or describe the facility type.';
    if (s === 3) {
      if (!data.name.trim()) next.name = 'Name is required.';
      if (!data.phone.trim()) next.phone = 'Phone is required.';
      if (!data.consent) next.consent = 'Please confirm you are happy to be contacted.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => { if (!validate(step)) return; if (step < 4) setStep((step + 1) as Step); };
  const back = () => { if (step > 1) setStep((step - 1) as Step); };

  const handleReview = (e: FormEvent) => {
    e.preventDefault();
    if (!validate(3)) return;
    setStep(4);
    setReady(true);
  };

  const lines = [
    `Quote enquiry — ${business.name}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Preferred contact: ${data.preferredContact}`,
    `Facility type: ${data.facilityType}`,
    data.size ? `Approx. size: ${data.size}` : null,
    data.challenges ? `Challenges / priorities: ${data.challenges}` : null,
    `Frequency: ${data.frequency}`,
  ].filter(Boolean).join('\n');

  const whatsappUrl = `${business.whatsappHref}?text=${encodeURIComponent(lines)}`;

  return (
    <div className="page-quote">
      <section className="section">
        <div className="container content-narrow">
          <p className="hero-eyebrow">Enquiry</p>
          <h1>Request a quote</h1>
          <p className="lead">Multi-step form. Details stay on this device until you choose how to send them. No automatic submission.</p>
          <div className="quote-progress" aria-label={`Step ${step} of 4`}>
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={`prog-dot ${n <= step ? 'active' : ''}`} />
            ))}
          </div>

          {step === 1 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>1. Facility</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="facilityType">Facility type *</label>
                <select id="facilityType" className="form-select" value={data.facilityType} onChange={(e) => update('facilityType', e.target.value)}>
                  <option value="">Select…</option>
                  <option value="Office">Office / corporate</option>
                  <option value="Retail">Retail</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Industrial">Industrial / warehouse</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Property management">Property management</option>
                  <option value="Other">Other</option>
                </select>
                {errors.facilityType && <p className="form-error">{errors.facilityType}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="size">Approximate size (optional)</label>
                <input id="size" className="form-input" value={data.size} onChange={(e) => update('size', e.target.value)} placeholder="e.g. sq ft or floors" />
              </div>
              <Button onClick={next}>Continue</Button>
            </div>
          )}

          {step === 2 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>2. Priorities</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="challenges">Challenges or priorities</label>
                <textarea id="challenges" className="form-textarea" value={data.challenges} onChange={(e) => update('challenges', e.target.value)} placeholder="What needs the most attention?" />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="frequency">Desired frequency</label>
                <select id="frequency" className="form-select" value={data.frequency} onChange={(e) => update('frequency', e.target.value)}>
                  <option value="discuss">Discuss options</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Several times per week</option>
                  <option value="weekly-once">Weekly</option>
                  <option value="as-needed">As needed</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button variant="secondary" onClick={back}>Back</Button>
                <Button onClick={next}>Continue</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form className="glass" style={{ padding: 'var(--space-6)' }} onSubmit={handleReview}>
              <h2>3. Your details</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="name">Name *</label>
                <input id="name" className="form-input" value={data.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" required />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="phone">Phone *</label>
                <input id="phone" type="tel" className="form-input" value={data.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" required />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="email">Email (optional)</label>
                <input id="email" type="email" className="form-input" value={data.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="preferred">Preferred contact method</label>
                <select id="preferred" className="form-select" value={data.preferredContact} onChange={(e) => update('preferredContact', e.target.value)}>
                  <option value="phone">Phone</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                </select>
              </div>
              <div className="form-field">
                <label style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                  <input type="checkbox" checked={data.consent} onChange={(e) => update('consent', e.target.checked)} />
                  <span>I am happy to be contacted about this enquiry using the details provided.</span>
                </label>
                {errors.consent && <p className="form-error">{errors.consent}</p>}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button type="button" variant="secondary" onClick={back}>Back</Button>
                <Button type="submit">Review</Button>
              </div>
            </form>
          )}

          {step === 4 && ready && (
            <div className="glass glass-strong" style={{ padding: 'var(--space-6)' }}>
              <h2>4. Review & send</h2>
              <p>This site does not store or automatically submit your enquiry. Choose how to send the details:</p>
              <pre style={{
                background: 'rgba(61, 26, 10, 0.06)', padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)',
                whiteSpace: 'pre-wrap', margin: 'var(--space-5) 0',
              }}>{lines}</pre>
              <div className="hero-actions" style={{ flexWrap: 'wrap' }}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Icon name="whatsapp" size={18} decorative /> Send via WhatsApp
                </a>
                <a href={business.phoneHref} className="btn btn-secondary">
                  <Icon name="phone" size={18} decorative /> Call {business.phoneDisplay}
                </a>
                <Button variant="ghost" onClick={() => setStep(3)}>Edit details</Button>
              </div>
              <p className="form-hint" style={{ marginTop: 'var(--space-5)' }}>
                Opening WhatsApp hands the message to you. You must press Send. No backend delivery is claimed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
