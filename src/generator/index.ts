import { parseProject } from '../parser/index.js';
import { generateMarkdown } from './markdown.js';
import {
  loadConfig,
  getDefaultConfig,
  mergeConfig,
} from '../config/index.js';

export interface GenerateOptions {
  config?: string;
  output?: string;
}

export async function generateReadme(
  projectPath: string,
  _options: GenerateOptions = {}
): Promise<string> {
  // Load and merge config
  const userConfig = await loadConfig(projectPath);
  const defaultConfig = getDefaultConfig();
  const config = mergeConfig(userConfig, defaultConfig);

  // Parse project structure and metadata
  const projectData = await parseProject(projectPath);

  // Generate markdown from parsed data
  const markdown = generateMarkdown(projectData, config.template);

  return markdown;
}
