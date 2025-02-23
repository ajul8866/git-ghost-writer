#!/usr/bin/env node

import { program } from 'commander';
import { getStagedDiff } from '../src/gitUtils.js';
import { generateCommitMessage } from '../src/commitGenerator.js';
import { getConfig } from '../src/config.js';

program
  .name('git-ghost-writer')
  .description('CLI tool to generate meaningful commit messages from staged changes')
  .version('1.0.0');

program
  .command('write', { isDefault: true })
  .option('-d, --dry-run', 'Print the generated message to the console instead of committing')
  .action(async (options) => {
    try {
      // Load configuration
      const config = getConfig();
      
      // Get the diff of the staged changes
      const diff = await getStagedDiff();

      if (!diff) {
        console.log('No staged changes found. Nothing to do.');
        process.exit(0);
      }

      // Generate a commit message using the diff and loaded config
      const message = await generateCommitMessage(diff, config);
      
      if (options.dryRun) {
        console.log('\n--- Dry Run: Generated Commit Message ---');
        console.log(message);
        console.log('---------------------------------------\n');
      } else {
        // TODO: Implement actual git commit logic
        console.log(`\nGenerated commit message: "${message}"`);
        console.log('(Committing is not yet implemented. Use --dry-run to preview.)');
      }

    } catch (error) {
      console.error('An error occurred:', error.message);
      process.exit(1);
    }
  });

program.parse();