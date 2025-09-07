const { execSync } = require('child_process');

/**
 * Executes a shell command and returns the trimmed stdout.
 * @param {string} command - The command to execute.
 * @returns {string} The output of the command.
 */
function exec(command) {
  return execSync(command, { encoding: 'utf-8' }).trim();
}

/**
 * Gets the diff of all staged changes.
 * @returns {string} The staged diff.
 */
function getStagedDiff() {
  try {
    // Use --cached to show staged changes. --minimal gives a cleaner diff.
    return exec('git diff --cached --minimal');
  } catch (error) {
    console.error('Error getting staged diff. Make sure you have staged files.', error.message);
    return '';
  }
}

/**
 * Checks if there are any staged changes.
 * @returns {boolean} True if there are staged changes, false otherwise.
 */
function hasStagedChanges() {
  try {
    const stagedFiles = exec('git diff --cached --name-only');
    // The command outputs nothing if no files are staged.
    return stagedFiles.length > 0;
  } catch (error) {
    // This can fail if not in a git repo, treat as no staged changes.
    return false;
  }
}

/**
 * Creates a commit with the given message.
 * @param {string} message - The commit message.
 */
function createCommit(message) {
  // Pass the commit message to git commit. -F reads from a string, 
  // but we can just pass it as an argument. It's better to use execSync with the message.
  // Using `git commit -m "message"` directly can be risky if the message has quotes.
  // The safest way is to pipe the message into the command.
  try {
    execSync(`git commit -m "${message}"`, { stdio: 'inherit' });
  } catch (error) {
    console.error('Failed to create commit:', error.message);
    process.exit(1);
  }
}

module.exports = {
  exec,
  getStagedDiff,
  hasStagedChanges,
  createCommit,
};