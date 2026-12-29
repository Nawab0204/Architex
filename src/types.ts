export type ProjectCategory =
  | 'All'
  | 'Residential'
  | 'Facade Study'
  | 'Civic & Landscape'
  | 'Infrastructure'
  | 'Open-Source Study';

export interface TechnicalDrawing {
  id: string;
  title: string;
  drawingNumber?: string;
  scale?: string;
  fileSource?: string;
  downloadUrl?: string;
  type: 'Floor Plan' | 'Elevation' | 'Section' | 'Detail' | 'Site Plan' | 'Technical Drawing';
  image: string;
  description: string;
  caption?: string;
  annotations?: string[];
}

export interface ProjectDocument {
  title: string;
  filename: string;
  url: string;
  size?: string;
  description?: string;
  type?: string;
}

export interface Project {
  id: string;
  slug: string;
  projectNumber: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  country?: string;
  year: string;
  status: string;
  area?: string;
  clientType?: string;
  image: string;
  heroImage: string;
  heroType?: 'render' | 'photo' | 'vector-drawing';
  description: string;
  brief: string;
  challenge?: string;
  approach: string;
  outcome?: string;
  keyHighlights?: Array<{ label: string; value: string }>;
  materialsAndSystems?: string[];
  timelineOrStages?: Array<{ stage: string; summary: string }>;
  isOpenSource?: boolean;
  sourceAttribution?: string;
  licence?: string;
  sourceUrl?: string;
  imageDisclaimer?: string;
  pdfDocuments?: ProjectDocument[];
  factsMatrix?: Record<string, string>;
  specifications: {
    area?: string;
    servicesProvided: string[];
  };
  gallery: Array<{
    source: string;
    caption: string;
    type: 'render' | 'photo' | 'vector-drawing';
    aspectRatio?: string;
  }>;
  drawings: TechnicalDrawing[];
  featured?: boolean;
  latest?: boolean;
}

export interface ServiceShowcaseImage {
  src: string;
  alt: string;
  caption: string;
  isDrawing?: boolean;
  href?: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  intro: string;
  body: string[];
  focusAreas: string[];
  image: string;
  imageAlt: string;
  imageCaption?: string;
  isDrawing?: boolean;
  gallery?: ServiceShowcaseImage[];
  closingNote?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}
