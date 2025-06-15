const gitUtils = require('./gitUtils');
const llm = require('./llm');

/**
 * Generates a commit message based on the staged diff.
 * @param {object} [options={}] - Configuration options.
 * @param {boolean} [options.dryRun=false] - If true, prints the message without committing.
 * @returns {Promise<string>} The generated commit message.
 */
async function generateCommit(options = {}) {
    try {
        const diff = await gitUtils.getStagedDiff();

        if (!diff) {
            console.log('No staged changes found.');
            return;
        }

        // Check for empty diff, which might occur if only whitespace changes are staged
        if (diff.trim() === '') {
            console.log('Staged changes are empty (e.g., only whitespace).');
            return;
        }

        console.log('Analyzing staged changes...');
        const commitMessage = await llm.generateMessage(diff);

        if (options.dryRun) {
            console.log('\n--- Dry Run ---');
            console.log(`Suggested commit message:\n${commitMessage}`);
            console.log('-----------------');
            return commitMessage;
        }

        console.log(`Generated commit message: ${commitMessage}`);
        // In a future step, this will be passed to `git commit -m <message>`
        // For now, the primary function of the generator is just to produce the string.
        return commitMessage;

    } catch (error) {
        console.error('Error during commit generation:', error.message);
        process.exit(1);
    }
}

module.exports = {
    generateCommit
};
