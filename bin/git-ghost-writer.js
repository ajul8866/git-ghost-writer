#!/usr/bin/env node

const { Command } = require('commander');
const { generateCommit } = require('../src/commitGenerator');

const program = new Command();

program
    .name('git-ghost-writer')
    .description('A CLI tool that automatically generates meaningful commit messages based on staged changes.')
    .version('1.0.0');

program
    .command('commit')
    .description('Generate a commit message for the currently staged changes.')
    .option('-d, --dry-run', 'Preview the generated message without committing.')
    .action((options) => {
        generateCommit(options.dryRun);
    });

program.parse();