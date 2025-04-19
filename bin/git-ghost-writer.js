#!/usr/bin/env node

import { getStagedChanges } from '../src/gitUtils.js';
import { generateCommitMessage } from '../src/commitGenerator.js';
import { program } from 'commander';

program
    .name('git-ghost-writer')
    .description('A CLI tool that automatically generates meaningful commit messages based on staged changes.')
    .version('1.0.0')
    .option('-d, --dry-run', 'Preview the generated message without committing.')
    .parse(process.argv);

const options = program.opts();

async function main() {
    try {
        const stagedDiff = await getStagedChanges();
        
        if (!stagedDiff || stagedDiff.trim() === '') {
            console.log('No staged changes found. Nothing to do.');
            process.exit(0);
        }

        const message = await generateCommitMessage(stagedDiff);

        console.log('\n--- Generated Commit Message ---');
        console.log(message);
        console.log('------------------------------\n');

        if (options.dryRun) {
            console.log('Dry run mode: exiting without committing.');
        } else {
            // TODO: Implement actual commit logic using a spawn or exec call
            console.log('Committing changes... (commit logic to be implemented)');
        }

    } catch (error) {
        console.error('An error occurred:', error.message);
        process.exit(1);
    }
}

main();