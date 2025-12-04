export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceTier {
  title: string;
  price: string;
  originalPrice?: string;
  description: string;
  features: string[];
  cta: string;
  recommended?: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  metric: string;
}

export interface Founder {
  name: string;
  role: string;
  image: string;
  bio: string;
}