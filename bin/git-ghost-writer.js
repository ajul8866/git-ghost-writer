#!/usr/bin/env node

import { Command } from 'commander';
import { version } from '../package.json';
import { generateCommitMessage } from '../src/commitGenerator.js';

const program = new Command();

program
  .name('git-ghost-writer')
  .description('CLI tool that automatically generates meaningful commit messages based on staged changes.')
  .version(version)
  .option('-d, --dry-run', 'Preview the generated message without committing')
  .action(async (options) => {
    try {
      const message = await generateCommitMessage();
      console.log('\nGenerated commit message:');
      console.log(`\n\t${message}\n`);

      if (options.dryRun) {
        console.log('Dry-run mode: exiting without committing.');
        return;
      }
      // TODO: Add actual commit logic here
      console.log('Commit logic not yet implemented.');

    } catch (error) {
      console.error('An error occurred:', error.message);
      process.exit(1);
    }
  });

program.parse();
