import type { SectionName } from '../templates/types.js';

export interface MoskaConfig {
  template?: string;
  sections?: {
    exclude?: SectionName[];
    include?: SectionName[];
  };
  badges?: {
    enabled?: boolean;
    custom?: Array<{
      alt: string;
      imageUrl: string;
      linkUrl: string;
    }>;
  };
  output?: string;
}
