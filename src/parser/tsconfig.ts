import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';

export interface TsConfigData {
  target?: string;
  module?: string;
  lib?: string[];
  strict?: boolean;
  esModuleInterop?: boolean;
  skipLibCheck?: boolean;
  moduleResolution?: string;
  outDir?: string;
  rootDir?: string;
  declaration?: boolean;
  declarationMap?: boolean;
  sourceMap?: boolean;
  composite?: boolean;
  types?: string[];
  baseUrl?: string;
  paths?: Record<string, string[]>;
}

interface RawTsConfig {
  extends?: string | string[];
  compilerOptions?: Record<string, unknown>;
}

export async function parseTsConfig(
  projectPath: string
): Promise<TsConfigData | null> {
  const tsconfigPath = join(projectPath, 'tsconfig.json');

  if (!existsSync(tsconfigPath)) {
    return null;
  }

  try {
    const content = await readFile(tsconfigPath, 'utf-8');
    // Remove comments from JSON (TypeScript allows comments in tsconfig)
    const cleanContent = removeJsonComments(content);
    const config = JSON.parse(cleanContent) as RawTsConfig;

    // Handle extends (basic support for now - just read the base config)
    let baseConfig: TsConfigData = {};
    if (config.extends) {
      const extendsPath = Array.isArray(config.extends)
        ? config.extends[0]
        : config.extends;
      baseConfig = (await parseExtendedConfig(projectPath, extendsPath)) || {};
    }

    const opts = config.compilerOptions || {};

    return {
      ...baseConfig,
      target: asString(opts.target),
      module: asString(opts.module),
      lib: asStringArray(opts.lib),
      strict: asBoolean(opts.strict),
      esModuleInterop: asBoolean(opts.esModuleInterop),
      skipLibCheck: asBoolean(opts.skipLibCheck),
      moduleResolution: asString(opts.moduleResolution),
      outDir: asString(opts.outDir),
      rootDir: asString(opts.rootDir),
      declaration: asBoolean(opts.declaration),
      declarationMap: asBoolean(opts.declarationMap),
      sourceMap: asBoolean(opts.sourceMap),
      composite: asBoolean(opts.composite),
      types: asStringArray(opts.types),
      baseUrl: asString(opts.baseUrl),
      paths: asRecord(opts.paths),
    };
  } catch (error) {
    console.warn(
      `Warning: Failed to parse tsconfig.json: ${(error as Error).message}`
    );
    return null;
  }
}

async function parseExtendedConfig(
  projectPath: string,
  extendsPath: string
): Promise<TsConfigData | null> {
  try {
    let resolvedPath: string;

    // Handle node_modules paths (e.g., "@tsconfig/node18/tsconfig.json")
    if (extendsPath.startsWith('@') || !extendsPath.startsWith('.')) {
      resolvedPath = join(projectPath, 'node_modules', extendsPath);
      // Add .json if not present
      if (!resolvedPath.endsWith('.json')) {
        resolvedPath += '.json';
      }
    } else {
      // Handle relative paths
      resolvedPath = join(projectPath, extendsPath);
    }

    if (!existsSync(resolvedPath)) {
      return null;
    }

    const content = await readFile(resolvedPath, 'utf-8');
    const cleanContent = removeJsonComments(content);
    const config = JSON.parse(cleanContent) as RawTsConfig;

    const opts = config.compilerOptions || {};

    return {
      target: asString(opts.target),
      module: asString(opts.module),
      lib: asStringArray(opts.lib),
      strict: asBoolean(opts.strict),
      esModuleInterop: asBoolean(opts.esModuleInterop),
      skipLibCheck: asBoolean(opts.skipLibCheck),
      moduleResolution: asString(opts.moduleResolution),
    };
  } catch (error) {
    return null;
  }
}

function removeJsonComments(json: string): string {
  // Remove single-line comments
  let result = json.replace(/\/\/.*$/gm, '');
  // Remove multi-line comments
  result = result.replace(/\/\*[\s\S]*?\*\//g, '');
  // Remove trailing commas (also allowed in tsconfig)
  result = result.replace(/,(\s*[}\]])/g, '$1');
  return result;
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function asBoolean(value: unknown): boolean | undefined {
  return typeof value === 'boolean' ? value : undefined;
}

function asStringArray(value: unknown): string[] | undefined {
  return Array.isArray(value) && value.every((v) => typeof v === 'string')
    ? value
    : undefined;
}

function asRecord(value: unknown): Record<string, string[]> | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, string[]>;
}
