import type { Technology, TechnologyCategory } from './types';

export const technologies: Technology[] = [
  // Frontend
  { id: 'vue', name: 'Vue', category: 'frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend' },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'backend' },
  { id: 'bun', name: 'Bun.sh', category: 'backend' },

  // Microservices
  { id: 'grpc', name: 'gRPC', category: 'microservices' },
  { id: 'rabbitmq', name: 'RabbitMQ', category: 'microservices' },
  { id: 'kafka', name: 'Kafka', category: 'microservices' },

  // CI/CD
  { id: 'jenkins', name: 'Jenkins', category: 'cicd' },
  { id: 'docker', name: 'Docker', category: 'cicd' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'cicd' },
  { id: 'github-actions', name: 'GitHub Actions', category: 'cicd' },

  // Design
  { id: 'figma', name: 'Figma', category: 'design' },
  { id: 'illustrator', name: 'Adobe Illustrator', category: 'design' },
  { id: 'indesign', name: 'Adobe InDesign', category: 'design' },
  { id: 'photoshop', name: 'Adobe Photoshop', category: 'design' },
  { id: 'after-effects', name: 'Adobe After Effects', category: 'design' },
  { id: 'blender', name: 'Blender 3D', category: 'design' },
];

export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    technologies: technologies.filter(t => t.category === 'frontend'),
  },
  {
    id: 'backend',
    title: 'Backend',
    technologies: technologies.filter(t => t.category === 'backend'),
  },
  {
    id: 'microservices',
    title: 'Microservices',
    technologies: technologies.filter(t => t.category === 'microservices'),
  },
  {
    id: 'cicd',
    title: 'CI/CD',
    technologies: technologies.filter(t => t.category === 'cicd'),
  },
  {
    id: 'design',
    title: 'Design Tools',
    technologies: technologies.filter(t => t.category === 'design'),
  },
];
