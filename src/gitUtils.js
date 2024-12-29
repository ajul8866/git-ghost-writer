// Placeholder for git-specific utility functions.
// This module will be expanded to handle more complex git interactions.

/**
 * Checks if we are inside a git repository.
 * @returns {boolean} True if inside a git repository, false otherwise.
 */
export function isGitRepo() {
  try {
    require('child_process').execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
    return true;
  } catch (e) {
    return false;
  }
}
