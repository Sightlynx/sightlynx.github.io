export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  services: Service[];
}
