import type { Service } from './types';

export const services: Service[] = [
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description: 'Logo, Color Palette, etc.',
    features: ['Logo and brand identity', 'Color palette', 'Brand guidelines'],
    icon: 'heroicons:eye',
  },
  {
    id: 'ux-ui-design',
    title: 'UX / UI Design',
    description: 'User experience and interface design',
    features: ['Prototyping', 'Interface design', 'Responsive design'],
    icon: 'heroicons:computer-desktop',
  },
  {
    id: 'custom-websites',
    title: 'Custom Websites',
    description: 'Custom websites',
    features: ['Corporate websites', 'E-commerce stores', 'Landing pages'],
    icon: 'heroicons:globe-alt',
  },
  {
    id: 'custom-crm-cms',
    title: 'Custom CRM, CMS',
    description: 'Management systems',
    features: ['CRM systems', 'CMS platforms', 'Admin panels'],
    icon: 'heroicons:cog-6-tooth',
  },
  {
    id: 'process-automation',
    title: 'Process Automation',
    description: 'Process automation',
    features: ['Business processes', 'Integrations', 'API development'],
    icon: 'heroicons:arrow-path',
  },
  {
    id: 'ad-assets',
    title: 'Ad Assets',
    description: 'Advertising materials',
    features: ['Google Ads', 'Facebook, Instagram', 'Banners and graphics'],
    icon: 'heroicons:megaphone',
  },
];
