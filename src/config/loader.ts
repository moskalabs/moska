import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import type { MoskaConfig } from './types.js';

const CONFIG_FILES = ['.moskarc.json', '.moskarc', 'moska.config.json'];

export async function loadConfig(
  projectPath: string
): Promise<MoskaConfig | null> {
  for (const configFile of CONFIG_FILES) {
    const configPath = join(projectPath, configFile);

    if (existsSync(configPath)) {
      try {
        const content = await readFile(configPath, 'utf-8');
        const config = JSON.parse(content) as MoskaConfig;
        return config;
      } catch (error) {
        console.warn(
          `Warning: Failed to parse config file ${configFile}: ${(error as Error).message}`
        );
        continue;
      }
    }
  }

  // Also check package.json for moska config
  const packageJsonPath = join(projectPath, 'package.json');
  if (existsSync(packageJsonPath)) {
    try {
      const content = await readFile(packageJsonPath, 'utf-8');
      const packageJson = JSON.parse(content) as { moska?: MoskaConfig };
      if (packageJson.moska) {
        return packageJson.moska;
      }
    } catch (error) {
      // Ignore errors from package.json
    }
  }

  return null;
}

export function getDefaultConfig(): MoskaConfig {
  return {
    template: 'default',
    badges: {
      enabled: true,
    },
    output: 'README.md',
  };
}

export function mergeConfig(
  userConfig: MoskaConfig | null,
  defaultConfig: MoskaConfig
): MoskaConfig {
  if (!userConfig) {
    return defaultConfig;
  }

  return {
    ...defaultConfig,
    ...userConfig,
    sections: {
      ...defaultConfig.sections,
      ...userConfig.sections,
    },
    badges: {
      ...defaultConfig.badges,
      ...userConfig.badges,
    },
  };
}
