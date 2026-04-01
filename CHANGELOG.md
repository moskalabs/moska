# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-01

### Initial Release

moska 1.0.0 is the first stable release of the automated README generator.

### Added

#### Core Features
- **CLI Interface** - Complete command-line tool with intuitive commands
  - `generate` - Generate and write README.md
  - `preview` - Preview README without writing
  - `init` - Create .moskarc.json configuration file
  - `help` - Display help information
  - `version` - Show version number

#### Code Analysis
- **Package.json Parser** - Full metadata extraction including:
  - Name, version, description
  - Repository URLs and homepage
  - Author and contributors
  - License information
  - Keywords and dependencies
  - Bin entry points for CLI detection
  - Scripts for documentation

- **TypeScript Config Parser** - tsconfig.json analysis for:
  - Compiler options
  - Target environment detection
  - Module system identification

- **Project Type Detection** - Intelligent identification of:
  - Library packages
  - CLI tools
  - Web applications (React, Vue, Next.js, etc.)
  - API servers (Express, Fastify, etc.)
  - Monorepo workspaces

#### Documentation Generation
- **Template System** - Flexible section-based templates with:
  - Default opinionated template
  - Customizable section ordering
  - Conditional section rendering

- **Rich README Sections**:
  - **Badges** - npm version, license, issues
  - **Features** - Project highlights and capabilities
  - **Requirements** - Node.js version and dependencies
  - **Installation** - npm install commands
  - **Usage** - CLI commands and code examples
  - **API Documentation** - For libraries and APIs
  - **Development** - Setup and development workflow
  - **Contributing** - Contribution guidelines
  - **License** - License information

- **Framework Detection** - Recognizes popular tools:
  - React, Vue, Angular, Svelte
  - Next.js, Nuxt, SvelteKit
  - Express, Fastify, Koa
  - TypeScript, Babel, Webpack
  - Vitest, Jest, Mocha

#### Configuration
- **Config System** - .moskarc.json support for:
  - Section toggling
  - Template selection
  - Custom settings per project

#### Developer Experience
- **TypeScript** - Built with strict TypeScript for type safety
- **Zero Dependencies** - No runtime dependencies for fast, lightweight execution
- **Fast Performance** - < 0.03s generation time
- **Error Handling** - Custom error class with helpful messages
- **Comprehensive Tests** - 35+ unit tests with full coverage

#### Build & Quality
- **ESLint** - Strict linting configuration
- **Prettier** - Consistent code formatting
- **Vitest** - Fast unit testing
- **TypeScript Strict Mode** - Maximum type safety
- **GitHub Actions** - CI/CD workflows for testing and releases

### Technical Details

- **Language**: TypeScript 5.3+
- **Runtime**: Node.js 18+
- **Module System**: ES Modules
- **Test Framework**: Vitest
- **Package Manager**: npm
- **License**: MIT

### Documentation

- Comprehensive README with examples
- Inline code documentation
- Type definitions for all modules
- Example projects for testing

---

## Roadmap

Future versions may include:

- Additional project type detection (Python, Go, Rust, etc.)
- Custom template creation and sharing
- Interactive mode for guided README generation
- Multiple output formats (RST, AsciiDoc)
- Plugin system for extensibility
- README validation and improvement suggestions

[1.0.0]: https://github.com/moska-studio/moska/releases/tag/v1.0.0
