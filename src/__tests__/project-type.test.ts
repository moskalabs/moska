import { describe, it, expect } from 'vitest';
import { detectProjectType } from '../parser/project-type.js';
import type { PackageJson } from '../parser/types.js';

describe('detectProjectType', () => {
  it('should detect CLI tool from bin field', () => {
    const pkg: PackageJson = {
      name: 'test-cli',
      version: '1.0.0',
      bin: { 'test-cli': './bin/cli.js' },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('cli');
    expect(result.confidence).toBe('high');
    expect(result.indicators).toContain('has bin field');
  });

  it('should detect monorepo from workspaces', () => {
    const pkg: PackageJson = {
      name: 'test-monorepo',
      version: '1.0.0',
      workspaces: ['packages/*'],
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('monorepo');
    expect(result.confidence).toBe('high');
  });

  it('should detect monorepo from lerna', () => {
    const pkg: PackageJson = {
      name: 'test-monorepo',
      version: '1.0.0',
      devDependencies: {
        lerna: '^7.0.0',
      },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('monorepo');
    expect(result.confidence).toBe('high');
  });

  it('should detect web-app from Next.js', () => {
    const pkg: PackageJson = {
      name: 'test-app',
      version: '1.0.0',
      dependencies: {
        next: '^14.0.0',
        react: '^18.0.0',
      },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('web-app');
    expect(result.confidence).toBe('high');
    expect(result.indicators).toContain('uses web framework');
  });

  it('should detect web-app from Vite', () => {
    const pkg: PackageJson = {
      name: 'test-app',
      version: '1.0.0',
      devDependencies: {
        vite: '^5.0.0',
      },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('web-app');
    expect(result.confidence).toBe('high');
  });

  it('should detect API from Express', () => {
    const pkg: PackageJson = {
      name: 'test-api',
      version: '1.0.0',
      dependencies: {
        express: '^4.18.0',
      },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('api');
    expect(result.confidence).toBe('high');
    expect(result.indicators).toContain('uses API framework');
  });

  it('should detect API from Fastify', () => {
    const pkg: PackageJson = {
      name: 'test-api',
      version: '1.0.0',
      dependencies: {
        fastify: '^4.0.0',
      },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('api');
    expect(result.confidence).toBe('high');
  });

  it('should detect library from exports field', () => {
    const pkg: PackageJson = {
      name: 'test-lib',
      version: '1.0.0',
      exports: {
        '.': './dist/index.js',
      },
      main: './dist/index.js',
      types: './dist/index.d.ts',
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('library');
    expect(result.confidence).toBe('high');
    expect(result.indicators).toContain('has exports field');
    expect(result.indicators).toContain('has main field');
    expect(result.indicators).toContain('has types field');
  });

  it('should detect library with medium confidence', () => {
    const pkg: PackageJson = {
      name: 'test-lib',
      version: '1.0.0',
      main: './index.js',
      module: './index.mjs',
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('library');
    expect(result.confidence).toBe('medium');
  });

  it('should return unknown for packages with no indicators', () => {
    const pkg: PackageJson = {
      name: 'test-unknown',
      version: '1.0.0',
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('unknown');
    expect(result.confidence).toBe('low');
    expect(result.indicators).toContain('no strong indicators found');
  });

  it('should prioritize CLI over library', () => {
    const pkg: PackageJson = {
      name: 'test-cli-lib',
      version: '1.0.0',
      bin: { 'test-cli-lib': './bin/cli.js' },
      main: './dist/index.js',
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('cli');
  });

  it('should prioritize monorepo over everything', () => {
    const pkg: PackageJson = {
      name: 'test-monorepo',
      version: '1.0.0',
      workspaces: ['packages/*'],
      bin: { 'test': './bin/cli.js' },
    };

    const result = detectProjectType(pkg);
    expect(result.type).toBe('monorepo');
  });
});
