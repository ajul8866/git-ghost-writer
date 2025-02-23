import { execSync } from 'child_process';

/**
 * Generates a commit message based on the provided diff and configuration.
 * @param {string} diff - The git diff string.
 * @param {object} config - The configuration object for the LLM.
 * @returns {Promise<string>} A promise that resolves with the generated commit message.
 */
export async function generateCommitMessage(diff, config) {
  // For now, we'll use a very basic local script or a placeholder.
  // This can be extended to call a local LLM or a web API later.
  
  if (!diff) {
    throw new Error('Cannot generate a commit message from an empty diff.');
  }

  // This is a placeholder for the actual LLM interaction.
  // It just analyzes the diff for a few keywords.
  let commitType = 'chore';
  let scope = '';
  let description = 'Update code';

  if (diff.includes('package.json')) {
    commitType = 'build';
    scope = 'deps';
    if (diff.includes('"dev"')) {
      description = 'Update development dependencies';
    } else {
      description = 'Update production dependencies';
    }
  } else if (diff.includes('test') || diff.includes('spec')) {
    commitType = 'test';
    description = 'Add or update tests';
  } else if (diff.includes('README.md')) {
    commitType = 'docs';
    description = 'Update documentation';
  } else if (diff.includes('src/')) {
    commitType = 'feat';
    description = 'Implement new feature or logic';
  }
  
  // Construct a conventional commit message
  const message = `${commitType}${scope ? `(${scope})` : ''}: ${description}`;
  
  // Simulate async operation (e.g., API call)
  return new Promise(resolve => {
    setTimeout(() => resolve(message), 500);
  });
}