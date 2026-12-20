export type ProjectCategory =
  | "New Construction"
  | "Extension / Dormer"
  | "Gut Renovation"
  | "Kitchen / Bath / Basement"
  | "For Sale Property";

export type ProjectStatus =
  | "New Construction"
  | "In Progress"
  | "Completed"
  | "For Sale";

export interface Project {
  id: string;
  title: string;
  location: string;
  neighborhood: string;
  category: ProjectCategory;
  status: ProjectStatus;
  bedrooms: number;
  bathrooms: number;
  sqft: string;
  lotSize: string;
  price?: string;
  buildType: string;
  timeline: string;
  completionPercent: number;
  coverImage: string;
  gallery: string[];
  summary: string;
  description: string;
  highlights: string[];
  floorPlanSpecs: {
    label: string;
    value: string;
  }[];
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type LeadStatus = "New" | "Contacted" | "Scheduled" | "Archived";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  propertyLocation: string;
  budget: string;
  timeline: string;
  message: string;
  projectId?: string;
  projectTitle?: string;
  sourcePage: string;
  status: LeadStatus;
  createdAt: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  pillar: "Construction" | "Real Estate";
  badge: string;
  heroImage: string;
  tagline: string;
  overview: string;
  estimatedTimeline: string;
  startingScope: string;
  scopeOfWork: {
    title: string;
    description: string;
  }[];
  materialStandards: string[];
  permitAndZoningNotes: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface LoginAlert {
  id: string;
  timestamp: string;
  method: "Password" | "Email";
  email: string;
  ip: string;
  userAgent: string;
  alertStatus: string;
  message: string;
}

export interface AlertSettings {
  ownerEmail: string;
  gmailAppPassword?: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPass?: string;
  webhookUrl?: string;
  alertsEnabled: boolean;
}

export type ReviewStatus = "Pending" | "Approved" | "Hidden";

export interface Review {
  id: string;
  name: string;
  location: string;
  project: string;
  rating: number;
  quote: string;
  status: ReviewStatus;
  featured: boolean;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
  published: boolean;
  updatedAt: string;
}
