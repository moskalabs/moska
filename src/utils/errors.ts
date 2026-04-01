/**
 * Custom error class for moska-specific errors
 */
export class MoskaError extends Error {
  constructor(
    message: string,
    public code: string,
    public recoverable: boolean = true
  ) {
    super(message);
    this.name = 'MoskaError';
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Format error for CLI output
 */
export function formatError(error: unknown): string {
  if (error instanceof MoskaError) {
    const lines: string[] = [];
    lines.push(`✗ Error: ${error.message}`);
    lines.push('');

    // Add helpful hints based on error code
    switch (error.code) {
      case 'MISSING_PACKAGE_JSON':
        lines.push('moska requires a valid Node.js project with package.json.');
        lines.push('');
        lines.push("Run 'npm init' to create a package.json, then try again.");
        break;
      case 'INVALID_CONFIG':
        lines.push('The .moskarc.json file contains invalid JSON.');
        lines.push('');
        lines.push("Run 'moska init' to create a valid config file.");
        break;
      case 'PARSE_ERROR':
        lines.push('Failed to parse project metadata.');
        lines.push('');
        lines.push('Please check your package.json and tsconfig.json for syntax errors.');
        break;
      case 'FILE_WRITE_ERROR':
        lines.push('Failed to write README file.');
        lines.push('');
        lines.push('Check file permissions and ensure the directory exists.');
        break;
    }

    return lines.join('\n');
  }

  if (error instanceof Error) {
    return `✗ Error: ${error.message}`;
  }

  return `✗ An unexpected error occurred: ${String(error)}`;
}

/**
 * Common error factory functions
 */
export const errors = {
  missingPackageJson: (path: string): MoskaError =>
    new MoskaError(
      `package.json not found at ${path}`,
      'MISSING_PACKAGE_JSON',
      true
    ),

  invalidConfig: (path: string, reason: string): MoskaError =>
    new MoskaError(
      `Invalid config file at ${path}: ${reason}`,
      'INVALID_CONFIG',
      true
    ),

  parseError: (file: string, reason: string): MoskaError =>
    new MoskaError(
      `Failed to parse ${file}: ${reason}`,
      'PARSE_ERROR',
      false
    ),

  fileWriteError: (path: string, reason: string): MoskaError =>
    new MoskaError(
      `Failed to write file ${path}: ${reason}`,
      'FILE_WRITE_ERROR',
      true
    ),

  fileReadError: (path: string, reason: string): MoskaError =>
    new MoskaError(
      `Failed to read file ${path}: ${reason}`,
      'FILE_READ_ERROR',
      true
    ),
};
