export interface ParsedArgs {
  command: 'generate' | 'preview' | 'init' | 'help' | 'version';
  path?: string;
  options: {
    output?: string;
    config?: string;
  };
}

export function parseArgs(args: string[]): ParsedArgs {
  if (args.length === 0 || args[0] === 'help' || args[0] === '--help' || args[0] === '-h') {
    return { command: 'help', options: {} };
  }

  if (args[0] === '--version' || args[0] === '-v') {
    return { command: 'version', options: {} };
  }

  const command = args[0] as ParsedArgs['command'];
  const validCommands = ['generate', 'preview', 'init'];

  if (!validCommands.includes(command)) {
    throw new Error(
      `Unknown command: ${command}\nValid commands: generate, preview, init, help, version`
    );
  }

  const path = args[1];
  const options: ParsedArgs['options'] = {};

  // Parse options (--output, --config)
  for (let i = 2; i < args.length; i++) {
    if (args[i] === '--output' || args[i] === '-o') {
      options.output = args[i + 1];
      i++;
    } else if (args[i] === '--config' || args[i] === '-c') {
      options.config = args[i + 1];
      i++;
    }
  }

  return { command, path, options };
}
