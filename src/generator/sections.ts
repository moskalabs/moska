import type { ProjectData } from '../parser/types.js';

/**
 * Generates a Features section based on project type and metadata
 */
export function generateFeatures(data: ProjectData): string | null {
  const features: string[] = [];

  // Type-specific features
  if (data.projectType === 'cli') {
    features.push('Command-line interface');
    if (data.bin && typeof data.bin === 'object') {
      features.push(`Multiple commands: ${Object.keys(data.bin).join(', ')}`);
    }
  }

  if (data.projectType === 'library') {
    if (data.module) {
      features.push('ES Module support');
    }
    if (data.main) {
      features.push('CommonJS support');
    }
    if (data.types) {
      features.push('TypeScript type definitions');
    }
    if (data.tsConfig?.strict) {
      features.push('Built with strict TypeScript');
    }
  }

  if (data.projectType === 'web-app') {
    const frameworks = detectFrameworks(data);
    if (frameworks.length > 0) {
      features.push(`Built with ${frameworks.join(', ')}`);
    }
  }

  if (data.projectType === 'api') {
    const apiFrameworks = detectApiFrameworks(data);
    if (apiFrameworks.length > 0) {
      features.push(`Powered by ${apiFrameworks.join(', ')}`);
    }
  }

  // General features
  if (data.engines?.node) {
    features.push(`Node.js ${data.engines.node} support`);
  }

  // No runtime dependencies
  if (!data.dependencies || Object.keys(data.dependencies).length === 0) {
    features.push('Zero runtime dependencies');
  }

  // Test coverage
  if (data.scripts?.test) {
    features.push('Comprehensive test suite');
  }

  return features.length > 0
    ? features.map((f) => `- ${f}`).join('\n')
    : null;
}

/**
 * Generates an API section for libraries
 */
export function generateAPI(data: ProjectData): string | null {
  if (data.projectType !== 'library') {
    return null;
  }

  const lines: string[] = [];
  lines.push('> API documentation coming soon. For now, please refer to the TypeScript definitions.');

  if (data.types) {
    lines.push('');
    lines.push(`TypeScript definitions are available at \`${data.types}\`.`);
  }

  if (data.exports) {
    lines.push('');
    lines.push('### Exports');
    lines.push('');
    if (typeof data.exports === 'string') {
      lines.push(`- Main export: \`${data.exports}\``);
    } else {
      const exportKeys = Object.keys(data.exports);
      exportKeys.forEach((key) => {
        lines.push(`- \`${key}\``);
      });
    }
  }

  return lines.join('\n');
}

/**
 * Generates a Requirements section
 */
export function generateRequirements(data: ProjectData): string | null {
  const requirements: string[] = [];

  if (data.engines?.node) {
    requirements.push(`- Node.js ${data.engines.node}`);
  }

  if (data.engines?.npm) {
    requirements.push(`- npm ${data.engines.npm}`);
  }

  if (data.peerDependencies && Object.keys(data.peerDependencies).length > 0) {
    requirements.push('');
    requirements.push('**Peer Dependencies:**');
    Object.entries(data.peerDependencies).forEach(([pkg, version]) => {
      requirements.push(`- ${pkg} ${version}`);
    });
  }

  return requirements.length > 0 ? requirements.join('\n') : null;
}

/**
 * Generates a Development section
 */
export function generateDevelopment(data: ProjectData): string {
  const lines: string[] = [];

  lines.push('To set up the project locally:');
  lines.push('');
  lines.push('```bash');
  lines.push('# Clone the repository');
  if (data.repositoryUrl) {
    lines.push(`git clone ${data.repositoryUrl}.git`);
  }
  lines.push('');
  lines.push('# Install dependencies');
  lines.push('npm install');
  lines.push('');

  // Common development scripts
  const devScripts = ['dev', 'build', 'test', 'lint'];
  const availableScripts = devScripts.filter(
    (script) => data.scripts && script in data.scripts
  );

  if (availableScripts.length > 0) {
    lines.push('# Development commands');
    availableScripts.forEach((script) => {
      lines.push(`npm run ${script}  # ${data.scripts![script]}`);
    });
  }

  lines.push('```');

  return lines.join('\n');
}

/**
 * Generates CLI documentation for CLI tools
 */
export function generateCLICommands(data: ProjectData): string | null {
  if (data.projectType !== 'cli') {
    return null;
  }

  const lines: string[] = [];
  const binName =
    typeof data.bin === 'string'
      ? data.name.split('/').pop()
      : Object.keys(data.bin || {})[0];

  lines.push('### Available Commands');
  lines.push('');
  lines.push('```bash');
  lines.push(`${binName} --help     # Show help`);
  lines.push(`${binName} --version  # Show version`);
  lines.push('```');

  return lines.join('\n');
}

/**
 * Helper: Detect web frameworks
 */
function detectFrameworks(data: ProjectData): string[] {
  const frameworks: string[] = [];
  const allDeps = { ...data.dependencies, ...data.devDependencies };

  const frameworkMap: Record<string, string> = {
    next: 'Next.js',
    react: 'React',
    vue: 'Vue',
    '@angular/core': 'Angular',
    svelte: 'Svelte',
    '@sveltejs/kit': 'SvelteKit',
    astro: 'Astro',
    gatsby: 'Gatsby',
  };

  Object.entries(frameworkMap).forEach(([pkg, name]) => {
    if (pkg in allDeps) {
      frameworks.push(name);
    }
  });

  return frameworks;
}

/**
 * Helper: Detect API frameworks
 */
function detectApiFrameworks(data: ProjectData): string[] {
  const frameworks: string[] = [];
  const allDeps = { ...data.dependencies, ...data.devDependencies };

  const frameworkMap: Record<string, string> = {
    express: 'Express',
    fastify: 'Fastify',
    koa: 'Koa',
    '@nestjs/core': 'NestJS',
    hapi: 'Hapi',
  };

  Object.entries(frameworkMap).forEach(([pkg, name]) => {
    if (pkg in allDeps) {
      frameworks.push(name);
    }
  });

  return frameworks;
}
