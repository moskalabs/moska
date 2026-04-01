import { readFile } from 'fs/promises';
import type { PackageJson, ProjectData } from './types.js';

function extractRepositoryUrl(
  repository: string | { type: string; url: string } | undefined
): string | undefined {
  if (!repository) return undefined;

  const url = typeof repository === 'string' ? repository : repository.url;

  // Clean up GitHub URLs
  if (url) {
    return url
      .replace(/^git\+/, '')
      .replace(/\.git$/, '')
      .replace(/^git@github\.com:/, 'https://github.com/')
      .replace(/^git:\/\/github\.com\//, 'https://github.com/');
  }

  return url;
}

function extractBugsUrl(
  bugs: string | { url?: string; email?: string } | undefined
): string | undefined {
  if (!bugs) return undefined;
  return typeof bugs === 'string' ? bugs : bugs.url;
}

function extractContributors(
  contributors: Array<string | { name: string; email?: string }> | undefined
): string[] | undefined {
  if (!contributors) return undefined;
  return contributors.map((c) => (typeof c === 'string' ? c : c.name));
}

export async function parsePackageJson(path: string): Promise<ProjectData> {
  try {
    const content = await readFile(path, 'utf-8');
    const pkg = JSON.parse(content) as PackageJson;

    const repositoryUrl = extractRepositoryUrl(pkg.repository);

    return {
      name: pkg.name,
      version: pkg.version,
      description: pkg.description,
      license: pkg.license,
      author: typeof pkg.author === 'string' ? pkg.author : pkg.author?.name,
      contributors: extractContributors(pkg.contributors),
      repository:
        typeof pkg.repository === 'string'
          ? pkg.repository
          : pkg.repository?.url,
      repositoryUrl,
      homepage: pkg.homepage,
      bugs: extractBugsUrl(pkg.bugs),
      keywords: pkg.keywords,
      scripts: pkg.scripts,
      dependencies: pkg.dependencies,
      devDependencies: pkg.devDependencies,
      peerDependencies: pkg.peerDependencies,
      main: pkg.main,
      module: pkg.module,
      types: pkg.types,
      exports: pkg.exports,
      bin: pkg.bin,
      type: pkg.type,
      engines: pkg.engines,
    };
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      throw new Error(
        `package.json not found at ${path}\n\nmoska requires a valid Node.js project with package.json.`
      );
    }
    throw new Error(`Failed to parse package.json: ${(error as Error).message}`);
  }
}
