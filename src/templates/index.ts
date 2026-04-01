import { defaultTemplate } from './default.js';
import type { Template } from './types.js';

export const templates: Record<string, Template> = {
  default: defaultTemplate,
};

export function getTemplate(name: string): Template {
  return templates[name] || templates.default;
}

export * from './types.js';
