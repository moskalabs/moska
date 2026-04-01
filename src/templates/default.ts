import type { ProjectData } from '../parser/types.js';
import type { Template, Section } from './types.js';
import {
  generateFeatures,
  generateAPI,
  generateRequirements,
  generateDevelopment,
  generateCLICommands,
} from '../generator/sections.js';

export const defaultTemplate: Template = {
  name: 'default',
  description: 'Default opinionated template with comprehensive sections',
  config: {
    sections: [
      'title',
      'badges',
      'description',
      'features',
      'installation',
      'usage',
      'api',
      'scripts',
      'contributing',
      'license',
    ],
    includeBadges: true,
    includeTableOfContents: false,
  },
  generate(data: ProjectData): Section[] {
    const sections: Section[] = [];

    // Title
    sections.push({
      name: 'title',
      content: `# ${data.name}`,
      order: 0,
      enabled: true,
    });

    // Badges
    if (this.config.includeBadges && data.repositoryUrl) {
      const badges = generateBadges(data);
      if (badges) {
        sections.push({
          name: 'badges',
          content: badges,
          order: 1,
          enabled: true,
        });
      }
    }

    // Description
    if (data.description) {
      sections.push({
        name: 'description',
        content: data.description,
        order: 2,
        enabled: true,
      });
    }

    // Features
    const features = generateFeatures(data);
    if (features) {
      sections.push({
        name: 'features',
        title: '## Features',
        content: features,
        order: 3,
        enabled: true,
      });
    }

    // Requirements
    const requirements = generateRequirements(data);
    if (requirements) {
      sections.push({
        name: 'requirements',
        title: '## Requirements',
        content: requirements,
        order: 4,
        enabled: true,
      });
    }

    // Installation
    sections.push({
      name: 'installation',
      title: '## Installation',
      content: generateInstallation(data),
      order: 5,
      enabled: true,
    });

    // Usage
    sections.push({
      name: 'usage',
      title: '## Usage',
      content: generateUsage(data),
      order: 6,
      enabled: true,
    });

    // CLI Commands (for CLI tools)
    const cliCommands = generateCLICommands(data);
    if (cliCommands) {
      sections.push({
        name: 'cli-commands',
        content: cliCommands,
        order: 7,
        enabled: true,
      });
    }

    // API (for libraries)
    const api = generateAPI(data);
    if (api) {
      sections.push({
        name: 'api',
        title: '## API',
        content: api,
        order: 8,
        enabled: true,
      });
    }

    // Scripts
    if (data.scripts && Object.keys(data.scripts).length > 0) {
      sections.push({
        name: 'scripts',
        title: '## Scripts',
        content: generateScripts(data),
        order: 9,
        enabled: true,
      });
    }

    // Development
    const development = generateDevelopment(data);
    if (development) {
      sections.push({
        name: 'development',
        title: '## Development',
        content: development,
        order: 10,
        enabled: true,
      });
    }

    // Contributing
    sections.push({
      name: 'contributing',
      title: '## Contributing',
      content: generateContributing(data),
      order: 11,
      enabled: true,
    });

    // License
    if (data.license) {
      sections.push({
        name: 'license',
        title: '## License',
        content: data.license,
        order: 12,
        enabled: true,
      });
    }

    return sections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);
  },
};

function generateBadges(data: ProjectData): string | null {
  const badges: string[] = [];

  // npm version badge
  badges.push(
    `[![npm version](https://img.shields.io/npm/v/${data.name}.svg)](https://www.npmjs.com/package/${data.name})`
  );

  // License badge
  if (data.license) {
    badges.push(
      `[![License](https://img.shields.io/npm/l/${data.name}.svg)](https://github.com/${extractGitHubRepo(data.repositoryUrl)}/blob/main/LICENSE)`
    );
  }

  // GitHub issues badge
  if (data.repositoryUrl) {
    const repo = extractGitHubRepo(data.repositoryUrl);
    if (repo) {
      badges.push(
        `[![Issues](https://img.shields.io/github/issues/${repo}.svg)](https://github.com/${repo}/issues)`
      );
    }
  }

  return badges.length > 0 ? badges.join(' ') : null;
}

function extractGitHubRepo(url: string | undefined): string | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+\/[^/]+)/);
  return match ? match[1] : null;
}

function generateInstallation(data: ProjectData): string {
  const lines: string[] = [];

  // npm install
  lines.push('```bash');
  lines.push(`npm install ${data.name}`);
  lines.push('```');

  // For CLI tools, also show global install
  if (data.projectType === 'cli') {
    lines.push('');
    lines.push('Or install globally:');
    lines.push('');
    lines.push('```bash');
    lines.push(`npm install -g ${data.name}`);
    lines.push('```');
  }

  return lines.join('\n');
}

function generateUsage(data: ProjectData): string {
  const lines: string[] = [];

  if (data.projectType === 'cli' && data.bin) {
    // CLI usage
    const binName =
      typeof data.bin === 'string' ? data.name : Object.keys(data.bin)[0];
    lines.push('```bash');
    lines.push(`${binName} --help`);
    lines.push('```');
  } else if (data.projectType === 'library') {
    // Library usage
    const importStyle = data.type === 'module' ? 'import' : 'require';

    if (importStyle === 'import') {
      lines.push('```javascript');
      lines.push(`import ${camelize(data.name)} from '${data.name}';`);
      lines.push('```');
    } else {
      lines.push('```javascript');
      lines.push(`const ${camelize(data.name)} = require('${data.name}');`);
      lines.push('```');
    }
  } else {
    // Generic usage
    lines.push('```javascript');
    lines.push(`import ${camelize(data.name)} from '${data.name}';`);
    lines.push('```');
  }

  return lines.join('\n');
}

function generateScripts(data: ProjectData): string {
  const lines: string[] = [];

  if (data.scripts) {
    for (const [name, command] of Object.entries(data.scripts)) {
      lines.push(`- \`npm run ${name}\` - ${command}`);
    }
  }

  return lines.join('\n');
}

function generateContributing(data: ProjectData): string {
  const lines: string[] = [];

  lines.push('Contributions are welcome! Please feel free to submit a Pull Request.');

  if (data.repositoryUrl) {
    lines.push('');
    lines.push('1. Fork the repository');
    lines.push('2. Create your feature branch (`git checkout -b feature/amazing-feature`)');
    lines.push('3. Commit your changes (`git commit -m \'Add some amazing feature\'`)');
    lines.push('4. Push to the branch (`git push origin feature/amazing-feature`)');
    lines.push('5. Open a Pull Request');
  }

  return lines.join('\n');
}

function camelize(str: string): string {
  // Remove scoped package prefix and convert to camelCase
  const name = str
    .replace(/^@[^/]+\//, '')
    .replace(/-([a-z])/g, (_match: string, c: string) => c.toUpperCase());
  return name.charAt(0).toLowerCase() + name.slice(1);
}
