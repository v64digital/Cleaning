export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  enabled: boolean;
  icon: string;
  points: string[];
}

export const services: ServiceItem[] = [
  {
    id: 'commercial-cleaning',
    slug: 'commercial-cleaning',
    title: 'Commercial Cleaning',
    shortDescription: 'Facility-focused cleaning plans for workplaces and shared commercial spaces.',
    enabled: true,
    icon: 'building',
    points: ['Scoped routines for your facility type', 'Shared and high-use area attention', 'Clear communication on priorities'],
  },
  {
    id: 'janitorial',
    slug: 'janitorial',
    title: 'Janitorial Services',
    shortDescription: 'Day-to-day janitorial support aligned with how your building operates.',
    enabled: true,
    icon: 'sparkles',
    points: ['Regular service discussion', 'Restrooms and common areas', 'Adaptable frequency conversation'],
  },
  {
    id: 'office-cleaning',
    slug: 'office-cleaning',
    title: 'Office Cleaning',
    shortDescription: 'Workstations, meeting rooms, reception and shared office spaces.',
    enabled: true,
    icon: 'briefcase',
    points: ['Desk and meeting room priorities', 'Kitchen and break areas', 'Reception and entry points'],
  },
  {
    id: 'floor-care',
    slug: 'floor-care',
    title: 'Commercial Floor Care',
    shortDescription: 'Floor maintenance discussions for hard floors and high-traffic surfaces.',
    enabled: true,
    icon: 'layers',
    points: ['Hard floor care options', 'Traffic pattern considerations', 'Presentation standards'],
  },
  {
    id: 'carpet-cleaning',
    slug: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    shortDescription: 'Carpet care for commercial environments when confirmed in scope.',
    enabled: true,
    icon: 'grid',
    points: ['Spot and area discussion', 'Scheduled deep-clean conversations', 'High-traffic zones'],
  },
  {
    id: 'disinfection',
    slug: 'disinfection',
    title: 'Disinfection & High-Touch Cleaning',
    shortDescription: 'High-touch surface attention as part of an agreed cleaning plan.',
    enabled: true,
    icon: 'shield',
    points: ['High-touch prioritisation', 'Shared equipment and fixtures', 'No clinical claims without confirmation'],
  },
  {
    id: 'day-porter',
    slug: 'day-porter',
    title: 'Day Porter Services',
    shortDescription: 'Daytime support for busy facilities when this service is confirmed.',
    enabled: true,
    icon: 'clock',
    points: ['Daytime presence discussion', 'Restock and tidy priorities', 'Responsive to building traffic'],
  },
  {
    id: 'post-construction',
    slug: 'post-construction',
    title: 'Post-Construction Cleaning',
    shortDescription: 'Cleanup support after construction or renovation work when scoped.',
    enabled: true,
    icon: 'hard-hat',
    points: ['Debris and dust priorities', 'Final presentation goals', 'Phased cleanup conversation'],
  },
];

export function getEnabledServices() {
  return services.filter((s) => s.enabled);
}

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug && s.enabled);
}
