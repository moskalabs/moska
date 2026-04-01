import { readFile, writeFile, access } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import type { ParsedArgs } from './args.js';
import { generateReadme } from '../generator/index.js';
import { errors } from '../utils/errors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export async function handleCommand(args: ParsedArgs): Promise<void> {
  switch (args.command) {
    case 'help':
      showHelp();
      break;
    case 'version':
      await showVersion();
      break;
    case 'generate':
      await handleGenerate(args);
      break;
    case 'preview':
      await handlePreview(args);
      break;
    case 'init':
      await handleInit(args);
      break;
    default:
      throw new Error(`Unknown command: ${String(args.command)}`);
  }
}

function showHelp(): void {
  console.log(`
moska - Automated README Generator

Usage:
  moska <command> [path] [options]

Commands:
  generate [path]     Generate README for project (default: current directory)
  preview [path]      Preview README without writing to file
  init [path]         Create .moskarc.json config file
  help                Show this help message
  version             Show version information

Options:
  -o, --output <file>    Output file path (default: README.md)
  -c, --config <file>    Config file path (default: .moskarc.json)

Examples:
  moska generate
  moska generate ./my-project
  moska preview
  moska init
  `);
}

async function showVersion(): Promise<void> {
  try {
    const packageJsonPath = join(__dirname, '../../package.json');
    const packageJson = await readFile(packageJsonPath, 'utf-8');
    const { version } = JSON.parse(packageJson) as { version: string };
    console.log(`moska v${version}`);
  } catch {
    console.log('moska v1.0.0');
  }
}

async function handleGenerate(args: ParsedArgs): Promise<void> {
  const projectPath = args.path || process.cwd();
  const outputPath = args.options?.output || join(projectPath, 'README.md');

  // Check if package.json exists
  try {
    await access(join(projectPath, 'package.json'));
  } catch {
    throw errors.missingPackageJson(join(projectPath, 'package.json'));
  }

  console.log(`✓ Generating README for ${projectPath}...`);

  const readme = await generateReadme(projectPath, args.options);

  // Write to file
  try {
    await writeFile(outputPath, readme, 'utf-8');
  } catch (error) {
    throw errors.fileWriteError(
      outputPath,
      error instanceof Error ? error.message : String(error)
    );
  }

  console.log(`✓ README generated successfully!`);
  console.log(`✓ Written to: ${outputPath}`);
}

async function handlePreview(args: ParsedArgs): Promise<void> {
  const projectPath = args.path || process.cwd();

  // Check if package.json exists
  try {
    await access(join(projectPath, 'package.json'));
  } catch {
    throw errors.missingPackageJson(join(projectPath, 'package.json'));
  }

  console.log(`✓ Previewing README for ${projectPath}...\n`);

  const readme = await generateReadme(projectPath, args.options);
  console.log(readme);
}

async function handleInit(args: ParsedArgs): Promise<void> {
  const projectPath = args.path || process.cwd();
  const configPath = join(projectPath, '.moskarc.json');

  console.log(`✓ Creating .moskarc.json in ${projectPath}...`);

  // Default config
  const defaultConfig = {
    template: 'default',
    sections: {
      title: true,
      badges: true,
      description: true,
      features: true,
      requirements: true,
      installation: true,
      usage: true,
      'cli-commands': true,
      api: true,
      scripts: true,
      development: true,
      contributing: true,
      license: true,
    },
    badges: {
      npm: true,
      license: true,
      issues: true,
    },
    customSections: [],
  };

  try {
    await writeFile(configPath, JSON.stringify(defaultConfig, null, 2) + '\n', 'utf-8');
  } catch (error) {
    throw errors.fileWriteError(
      configPath,
      error instanceof Error ? error.message : String(error)
    );
  }

  console.log(`✓ Config file created at: ${configPath}`);
  console.log('✓ Edit .moskarc.json to customize your README generation!');
}
