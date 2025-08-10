const gitUtils = require('./gitUtils');
const config = require('./config');
const llm = require('./llm');

/**
 * Generates a commit message based on the staged changes.
 * @param {boolean} isDryRun - If true, prints the message without committing.
 */
async function generateCommit(isDryRun = false) {
    try {
        // 1. Get the staged diff
        const diff = await gitUtils.getStagedDiff();
        if (!diff) {
            console.log('No staged changes to commit.');
            return;
        }

        // 2. Generate a message using the LLM
        let commitMessage = await llm.generateMessage(diff);
        if (!commitMessage) {
            console.error('Failed to generate commit message.');
            return;
        }
        
        // Strip ANSI control characters for clean output
        commitMessage = commitMessage.replace(/[\x1b\[0-9;]*m/g, '');
        
        console.log('Generated Commit Message:');
        console.log('---');
        console.log(commitMessage);
        console.log('---');

        // 3. Commit or perform a dry run
        if (isDryRun) {
            console.log('\n[Dry Run] Commit not performed.');
        } else {
            await gitUtils.commit(commitMessage);
            console.log('Changes committed successfully.');
        }

    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}

module.exports = {
    generateCommit,
};