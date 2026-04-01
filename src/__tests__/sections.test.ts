import { describe, it, expect } from 'vitest';
import {
  generateFeatures,
  generateAPI,
  generateRequirements,
  generateDevelopment,
  generateCLICommands,
} from '../generator/sections.js';
import type { ProjectData } from '../parser/types.js';

describe('generateFeatures', () => {
  it('should generate features for CLI project', () => {
    const data: ProjectData = {
      name: 'test-cli',
      version: '1.0.0',
      projectType: 'cli',
      bin: { 'test-cli': './bin/cli.js' },
      scripts: { test: 'vitest' },
    };

    const result = generateFeatures(data);
    expect(result).toContain('Command-line interface');
    expect(result).toContain('Comprehensive test suite');
  });

  it('should generate features for library with TypeScript', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      projectType: 'library',
      module: './dist/index.mjs',
      main: './dist/index.js',
      types: './dist/index.d.ts',
      tsConfig: { strict: true },
    };

    const result = generateFeatures(data);
    expect(result).toContain('ES Module support');
    expect(result).toContain('CommonJS support');
    expect(result).toContain('TypeScript type definitions');
    expect(result).toContain('Built with strict TypeScript');
  });

  it('should detect zero runtime dependencies', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      projectType: 'library',
    };

    const result = generateFeatures(data);
    expect(result).toContain('Zero runtime dependencies');
  });

  it('should not show zero dependencies when dependencies exist', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      projectType: 'library',
      dependencies: { express: '^4.18.0' },
      main: './index.js',
    };

    const result = generateFeatures(data);
    expect(result).toBeTruthy();
    expect(result).not.toContain('Zero runtime dependencies');
  });
});

describe('generateAPI', () => {
  it('should return null for non-library projects', () => {
    const data: ProjectData = {
      name: 'test-cli',
      version: '1.0.0',
      projectType: 'cli',
    };

    const result = generateAPI(data);
    expect(result).toBeNull();
  });

  it('should generate API docs placeholder for library', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      projectType: 'library',
      types: './dist/index.d.ts',
    };

    const result = generateAPI(data);
    expect(result).toContain('API documentation coming soon');
    expect(result).toContain('./dist/index.d.ts');
  });

  it('should list exports for library with exports field', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      projectType: 'library',
      exports: {
        '.': './dist/index.js',
        './utils': './dist/utils.js',
      },
    };

    const result = generateAPI(data);
    expect(result).toContain('Exports');
    expect(result).toContain('.');
    expect(result).toContain('./utils');
  });
});

describe('generateRequirements', () => {
  it('should return null when no requirements', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
    };

    const result = generateRequirements(data);
    expect(result).toBeNull();
  });

  it('should list Node.js engine requirement', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      engines: { node: '>=18.0.0' },
    };

    const result = generateRequirements(data);
    expect(result).toContain('Node.js >=18.0.0');
  });

  it('should list peer dependencies', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      engines: { node: '>=18.0.0' },
      peerDependencies: {
        react: '^18.0.0',
        'react-dom': '^18.0.0',
      },
    };

    const result = generateRequirements(data);
    expect(result).toContain('Node.js >=18.0.0');
    expect(result).toContain('Peer Dependencies');
    expect(result).toContain('react ^18.0.0');
    expect(result).toContain('react-dom ^18.0.0');
  });
});

describe('generateDevelopment', () => {
  it('should generate development section with clone command', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      repositoryUrl: 'https://github.com/test/test-lib',
    };

    const result = generateDevelopment(data);
    expect(result).toContain('git clone https://github.com/test/test-lib.git');
    expect(result).toContain('npm install');
  });

  it('should list available development scripts', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      scripts: {
        dev: 'vite',
        build: 'tsc',
        test: 'vitest',
        lint: 'eslint',
        format: 'prettier',
      },
    };

    const result = generateDevelopment(data);
    expect(result).toContain('npm run dev');
    expect(result).toContain('npm run build');
    expect(result).toContain('npm run test');
    expect(result).toContain('npm run lint');
  });
});

describe('generateCLICommands', () => {
  it('should return null for non-CLI projects', () => {
    const data: ProjectData = {
      name: 'test-lib',
      version: '1.0.0',
      projectType: 'library',
    };

    const result = generateCLICommands(data);
    expect(result).toBeNull();
  });

  it('should generate CLI commands for CLI project', () => {
    const data: ProjectData = {
      name: 'test-cli',
      version: '1.0.0',
      projectType: 'cli',
      bin: { 'test-cli': './bin/cli.js' },
    };

    const result = generateCLICommands(data);
    expect(result).toContain('Available Commands');
    expect(result).toContain('test-cli --help');
    expect(result).toContain('test-cli --version');
  });

  it('should handle string bin field', () => {
    const data: ProjectData = {
      name: 'test-cli',
      version: '1.0.0',
      projectType: 'cli',
      bin: './bin/cli.js',
    };

    const result = generateCLICommands(data);
    expect(result).toContain('test-cli --help');
  });
});
