const { execSync } = require('child_process');

/**
 * Gets the staged changes from the git repository.
 * @returns {string} A string containing the git diff of staged changes.
 */
function getStagedChanges() {
  try {
    const diff = execSync('git diff --cached', { encoding: 'utf-8' });
    return diff;
  } catch (error) {
    throw new Error('Could not get staged changes. Make sure you have staged some files.');
  }
}

/**
 * Executes git commit with the provided message.
 * @param {string} message The commit message to use.
 */
function commitChanges(message) {
  try {
    // The -m flag allows for the commit message to be passed from the command line
    execSync(`git commit -m "${message}"`);
  } catch (error) {
    // stderr is printed by default, so we just re-throw to signal failure.
    throw new Error('Git commit failed.');
  }
}

module.exports = {
  getStagedChanges,
  commitChanges,
};
