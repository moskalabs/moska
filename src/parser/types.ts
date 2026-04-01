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

export interface ProjectData {
  name: string;
  version: string;
  description?: string;
  license?: string;
  author?: string;
  contributors?: string[];
  repository?: string;
  repositoryUrl?: string;
  homepage?: string;
  bugs?: string;
  keywords?: string[];
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  main?: string;
  module?: string;
  types?: string;
  exports?: Record<string, unknown> | string;
  bin?: string | Record<string, string>;
  type?: 'module' | 'commonjs';
  engines?: Record<string, string>;
  tsConfig?: TsConfigData;
  projectType?: 'library' | 'cli' | 'web-app' | 'api' | 'monorepo' | 'unknown';
}

export interface PackageJson {
  name: string;
  version: string;
  description?: string;
  license?: string;
  author?: string | { name: string; email?: string };
  contributors?: Array<string | { name: string; email?: string }>;
  repository?: string | { type: string; url: string };
  homepage?: string;
  bugs?: string | { url?: string; email?: string };
  keywords?: string[];
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  main?: string;
  module?: string;
  types?: string;
  exports?: Record<string, unknown> | string;
  bin?: string | Record<string, string>;
  type?: 'module' | 'commonjs';
  engines?: Record<string, string>;
  workspaces?: string[] | { packages: string[] };
  publishConfig?: Record<string, unknown>;
}
