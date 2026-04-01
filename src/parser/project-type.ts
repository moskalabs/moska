import type { PackageJson, ProjectData } from './types.js';

export type ProjectType = 'library' | 'cli' | 'web-app' | 'api' | 'monorepo' | 'unknown';

interface DetectionResult {
  type: ProjectType;
  confidence: 'high' | 'medium' | 'low';
  indicators: string[];
}

/**
 * Detects the project type based on package.json metadata
 * Uses multiple heuristics to determine the most likely project type
 */
export function detectProjectType(pkg: PackageJson): DetectionResult {
  const indicators: string[] = [];

  // Check for monorepo (highest priority)
  if (pkg.workspaces || (pkg.devDependencies && ('lerna' in pkg.devDependencies || 'nx' in pkg.devDependencies || 'turbo' in pkg.devDependencies))) {
    indicators.push('has workspaces or monorepo tools');
    return {
      type: 'monorepo',
      confidence: 'high',
      indicators,
    };
  }

  // Check for CLI tool
  if (pkg.bin) {
    indicators.push('has bin field');
    return {
      type: 'cli',
      confidence: 'high',
      indicators,
    };
  }

  // Check for web app frameworks
  const webFrameworks = [
    'next',
    'nuxt',
    'vite',
    'react-scripts',
    'vue-cli-service',
    'angular',
    '@sveltejs/kit',
    'gatsby',
    'astro',
  ];

  const allDeps = {
    ...pkg.dependencies,
    ...pkg.devDependencies,
  };

  const hasWebFramework = webFrameworks.some((framework) => framework in allDeps);
  if (hasWebFramework) {
    indicators.push('uses web framework');
    return {
      type: 'web-app',
      confidence: 'high',
      indicators,
    };
  }

  // Check for API/server frameworks
  const apiFrameworks = [
    'express',
    'fastify',
    'koa',
    '@nestjs/core',
    'hapi',
    '@hono/node-server',
    'restify',
  ];

  const hasApiFramework = apiFrameworks.some((framework) => framework in allDeps);
  if (hasApiFramework) {
    indicators.push('uses API framework');
    return {
      type: 'api',
      confidence: 'high',
      indicators,
    };
  }

  // Check for library indicators
  const libraryIndicators = {
    hasExports: !!pkg.exports,
    hasMain: !!pkg.main,
    hasModule: !!pkg.module,
    hasTypes: !!pkg.types,
    hasPublishConfig: !!pkg.publishConfig,
  };

  const libraryScore = Object.values(libraryIndicators).filter(Boolean).length;

  if (libraryScore >= 2) {
    if (libraryIndicators.hasExports) indicators.push('has exports field');
    if (libraryIndicators.hasMain) indicators.push('has main field');
    if (libraryIndicators.hasModule) indicators.push('has module field');
    if (libraryIndicators.hasTypes) indicators.push('has types field');

    return {
      type: 'library',
      confidence: libraryScore >= 3 ? 'high' : 'medium',
      indicators,
    };
  }

  // Default fallback
  indicators.push('no strong indicators found');
  return {
    type: 'unknown',
    confidence: 'low',
    indicators,
  };
}

/**
 * Enriches ProjectData with detected project type
 */
export function enrichWithProjectType(data: ProjectData, pkg: PackageJson): ProjectData {
  const detection = detectProjectType(pkg);

  return {
    ...data,
    projectType: detection.type,
  };
}
