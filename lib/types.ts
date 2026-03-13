export interface SanityWorkProject {
  _id: string;
  title: string;
  category: string;
  tagline: string;
  bgColor: string;
  darkText: boolean;
  slug?: string;
  services?: string[];
  image?: SanityImage;
}

export interface SanityMethodStep {
  _id: string;
  number: string;
  title: string;
  description: string;
  linkLabel: string;
  linkHref: string;
}

export interface SanityService {
  _id: string;
  order: number;
  name: string;
}

export interface SanityTestimonial {
  _id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
}

export interface SanityFaqItem {
  _id: string;
  question: string;
  answer: string;
}

export interface SanityBlogPost {
  _id: string;
  title: string;
  date: string;
  slug?: string;
  category?: string;
  image?: SanityImage;
}

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PortableTextBlock = any;

export interface SanityWorkProjectDetail extends SanityWorkProject {
  description?: PortableTextBlock[];
}

export interface SanityBlogPostDetail extends SanityBlogPost {
  body?: PortableTextBlock[];
}

export interface MethodPhase {
  _id: string;
  order: number;
  number: string;
  title: string;
  headline?: string;
  body?: PortableTextBlock[];
  deliverables?: string[];
}
