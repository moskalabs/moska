import type { ProjectData } from '../parser/types.js';
import { getTemplate } from '../templates/index.js';

export function generateMarkdown(
  data: ProjectData,
  templateName: string = 'default'
): string {
  const template = getTemplate(templateName);
  const sections = template.generate(data);

  const output: string[] = [];

  for (const section of sections) {
    // Add section title if present
    if (section.title) {
      output.push(section.title);
      output.push('');
    }

    // Add section content
    output.push(section.content);
    output.push('');
  }

  // Remove trailing empty line
  if (output[output.length - 1] === '') {
    output.pop();
  }

  return output.join('\n');
}
