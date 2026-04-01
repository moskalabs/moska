import type { ProjectData } from '../parser/types.js';

export type SectionName =
  | 'title'
  | 'badges'
  | 'description'
  | 'features'
  | 'requirements'
  | 'installation'
  | 'usage'
  | 'cli-commands'
  | 'api'
  | 'configuration'
  | 'scripts'
  | 'development'
  | 'contributing'
  | 'license'
  | 'authors';

export interface Section {
  name: SectionName;
  title?: string;
  content: string;
  order: number;
  enabled: boolean;
}

export interface TemplateConfig {
  sections: SectionName[];
  includeBadges: boolean;
  includeTableOfContents: boolean;
}

export interface Template {
  name: string;
  description: string;
  config: TemplateConfig;
  generate(data: ProjectData): Section[];
}
