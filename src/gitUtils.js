const { execSync } = require('child_process');

/**
 * Retrieves the staged changes as a unified diff.
 * @param {string} [against='HEAD'] The commit to diff against. Defaults to HEAD.
 * @returns {string} The unified diff string.
 * @throws {Error} If git command fails or no staged changes are found.
 */
function getStagedDiff(against = 'HEAD') {
  try {
    // Use --cached to get only staged changes.
    const diff = execSync(`git diff --cached ${against}`, { encoding: 'utf8' });
    return diff;
  } catch (error) {
    // A non-zero exit status often means there are no staged changes.
    // We check the status code to provide a more helpful message.
    if (error.status === 128) {
      // Error 128 can mean not a git repo or other fatal errors.
      throw new Error('Not a git repository or other fatal git error.');
    } else if (error.status === 1 && !error.stdout) {
      // Status 1 with no stdout often means no staged changes.
      return '';
    } else {
      // Re-throw other errors.
      throw new Error(`Failed to get git diff: ${error.message}`);
    }
  }
}

module.exports = {
  getStagedDiff,
};