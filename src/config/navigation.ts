import { business } from './business';

export interface NavItem {
  label: string;
  path: string;
  hidden?: boolean;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'Overview', path: '/services' },
      { label: 'Commercial Cleaning', path: '/services/commercial-cleaning' },
      { label: 'Janitorial', path: '/services/janitorial' },
      { label: 'Office Cleaning', path: '/services/office-cleaning' },
      { label: 'Floor Care', path: '/services/floor-care' },
      { label: 'Carpet Cleaning', path: '/services/carpet-cleaning' },
      { label: 'Disinfection', path: '/services/disinfection' },
      { label: 'Day Porter', path: '/services/day-porter' },
      { label: 'Post-Construction', path: '/services/post-construction' },
    ],
  },
  { label: 'Industries', path: '/industries' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
];

export const footerNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
  { label: 'Request a Quote', path: '/request-quote' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
];


export const dockItems = [
  { id: 'quote', label: 'Quote', path: '/request-quote', icon: 'quote' as const, type: 'route' as const },
  { id: 'call', label: 'Call', path: business.phoneHref, icon: 'phone' as const, type: 'tel' as const },
  { id: 'home', label: 'Home', path: '/', icon: 'home' as const, type: 'route' as const },
  { id: 'services', label: 'Services', path: '/services', icon: 'sparkles' as const, type: 'route' as const },
  { id: 'whatsapp', label: 'WhatsApp', path: business.whatsappHref, icon: 'whatsapp' as const, type: 'external' as const },
];
