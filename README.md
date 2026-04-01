# moska

[![npm version](https://img.shields.io/npm/v/moska.svg)](https://www.npmjs.com/package/moska) [![License](https://img.shields.io/npm/l/moska.svg)](https://github.com/moska-studio/moska/blob/main/LICENSE) [![Issues](https://img.shields.io/github/issues/moska-studio/moska.svg)](https://github.com/moska-studio/moska/issues)

Automated README generator for code repositories. Generate professional, comprehensive README files from your codebase with a single command.

**moska** analyzes your project structure, package.json, TypeScript configuration, and code patterns to automatically generate well-structured README documentation. No AI, no network calls - just fast, local static analysis.

## Features

- **Automatic code analysis** - Parses package.json, tsconfig.json, and project structure
- **Smart project detection** - Identifies project type (library, CLI, web app, API, monorepo)
- **Rich documentation** - Generates badges, installation instructions, usage examples, and more
- **Template system** - Customizable sections and templates via .moskarc.json
- **Framework detection** - Recognizes popular frameworks and tools
- **Zero dependencies** - Fast, lightweight, no external runtime dependencies
- **TypeScript-first** - Built with strict TypeScript for reliability
- **Comprehensive tests** - Full test coverage with 35+ unit tests

## Requirements

- Node.js >=18.0.0

## Installation

```bash
npm install moska
```

Or install globally:

```bash
npm install -g moska
```

## Quick Start

```bash
# Install globally
npm install -g moska

# Navigate to your project
cd my-project

# Generate README
moska generate

# Or preview without writing
moska preview

# Initialize config file
moska init
```

## Usage

### Commands

#### `generate`
Generate and write README.md to your project root.

```bash
moska generate [path]
```

Options:
- `path` - Path to project directory (default: current directory)

#### `preview`
Preview generated README without writing to disk.

```bash
moska preview [path]
```

#### `init`
Create a `.moskarc.json` configuration file with default settings.

```bash
moska init
```

#### `help`
Display help information.

```bash
moska help
```

#### `version`
Display moska version.

```bash
moska version
```

### Configuration

Create a `.moskarc.json` file in your project root to customize README generation:

```json
{
  "sections": {
    "badges": true,
    "features": true,
    "installation": true,
    "usage": true,
    "api": false,
    "development": true,
    "contributing": true,
    "license": true
  },
  "templates": {
    "default": "default"
  }
}
```

## Scripts

- `npm run build` - tsc
- `npm run dev` - tsx src/cli/index.ts
- `npm run test` - vitest
- `npm run test:coverage` - vitest --coverage
- `npm run lint` - eslint src --ext .ts
- `npm run format` - prettier --write "src/**/*.ts"
- `npm run typecheck` - tsc --noEmit

## Development

To set up the project locally:

```bash
# Clone the repository
git clone https://github.com/moska-studio/moska.git

# Install dependencies
npm install

# Development commands
npm run dev  # tsx src/cli/index.ts
npm run build  # tsc
npm run test  # vitest
npm run lint  # eslint src --ext .ts
```

## How It Works

1. **Project Analysis** - moska scans your project directory and reads package.json, tsconfig.json, and other config files
2. **Type Detection** - Identifies your project type based on dependencies, structure, and configuration
3. **Content Generation** - Generates appropriate sections based on project type and configuration
4. **Markdown Output** - Produces clean, well-formatted markdown with badges, code examples, and documentation

## Supported Project Types

- **Library** - npm packages and reusable modules
- **CLI** - Command-line tools with bin entry points
- **Web App** - React, Vue, Next.js, and other web applications
- **API** - Express, Fastify, and other server applications
- **Monorepo** - Workspaces and multi-package repositories

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:
- All tests pass (`npm test`)
- Code is linted (`npm run lint`)
- Types are valid (`npm run typecheck`)

## License

MIT - see [LICENSE](LICENSE) file for details

---

Built with ❤️ by [moska studio](https://github.com/moska-studio)