import { getStagedDiff } from './gitUtils.js';
import { getConfiguration } from './config.js';
import { getLLMProvider } from './llm.js';

/**
 * Generates a commit message for the currently staged changes.
 * @param {object} [options] - CLI options.
 * @param {boolean} [options.dryRun] - If true, prints the message instead of committing.
 * @returns {Promise<void>}
 */
export async function generateCommitMessage(options = {}) {
    try {
        const config = getConfiguration();
        const diff = await getStagedDiff();

        if (!diff) {
            console.log('No staged changes to generate a commit message for.');
            return;
        }

        console.log('Analyzing staged changes...');
        
        const llmProvider = getLLMProvider(config.llm);
        const commitMessage = await llmProvider.generateMessage(diff);

        console.log('\n--- Generated Commit Message ---');
        console.log(commitMessage);
        console.log('------------------------------\n');

        if (options.dryRun) {
            console.log('Dry run mode: Commit not created.');
            return;
        }

        // TODO: Implement actual git commit logic in a future step.
        // This will involve using a child process to run `git commit -m "<message>"`
        console.log('Commit message generated. Ready to commit.');

    } catch (error) {
        console.error(`An error occurred: ${error.message}`);
        // Exit with a non-zero code to indicate failure for CI/automation.
        process.exit(1);
    }
}
