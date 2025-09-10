export interface Technology {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'microservices' | 'cicd' | 'design';
}

export interface TechnologyCategory {
  id: string;
  title: string;
  technologies: Technology[];
}
