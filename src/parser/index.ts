import { join } from 'path';
import { readFile } from 'fs/promises';
import { parsePackageJson } from './package.js';
import { parseTsConfig } from './tsconfig.js';
import { detectProjectType } from './project-type.js';
import type { ProjectData, PackageJson } from './types.js';

export async function parseProject(projectPath: string): Promise<ProjectData> {
  // Parse package.json
  const packageJsonPath = join(projectPath, 'package.json');
  const projectData = await parsePackageJson(packageJsonPath);

  // Read raw package.json for project type detection
  const pkgContent = await readFile(packageJsonPath, 'utf-8');
  const pkg = JSON.parse(pkgContent) as PackageJson;

  // Parse tsconfig.json if present
  const tsConfigData = await parseTsConfig(projectPath);
  if (tsConfigData) {
    projectData.tsConfig = tsConfigData;
  }

  // Detect project type using enhanced detection
  const detection = detectProjectType(pkg);
  projectData.projectType = detection.type;

  return projectData;
}

export { detectProjectType } from './project-type.js';
