#!/usr/bin/env node

import { parseArgs } from './args.js';
import { handleCommand } from './commands.js';
import { formatError } from '../utils/errors.js';

async function main(): Promise<void> {
  try {
    const args = parseArgs(process.argv.slice(2));
    await handleCommand(args);
  } catch (error) {
    console.error(formatError(error));
    process.exit(1);
  }
}

void main();
