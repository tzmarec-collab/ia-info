export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  category: string;
  date: string;
  content: BlogPostContent[];
  metaDescription: string;
  keywords: string;
}

export type BlogPostContent = 
  | { type: 'paragraph'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'cta'; text: string; link: string };

export interface Tool {
  name: string;
  description: string;
  category: 'Voice' | 'Beat' | 'Mixing' | 'Lyrics';
  price: 'Gratuit' | 'Freemium' | 'Payant';
  link: string;
}

export interface Preset {
  title: string;
  description: string;
  software: string; // e.g., "RVC", "Suno", "Ableton"
  downloadLink: string;
}