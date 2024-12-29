import { execSync } from 'child_process';

/**
 * Analyzes the staged diff to generate a context for the commit message.
 * @returns {string} The git diff of staged changes.
 */
function getStagedDiff() {
  try {
    // Get staged changes, ignoring whitespace and providing context
    const diff = execSync('git diff --cached --ignore-all-space', { encoding: 'utf8' });
    if (!diff.trim()) {
      throw new Error('No staged changes found.');
    }
    return diff;
  } catch (error) {
    console.error('Could not retrieve staged diff. Do you have staged changes?');
    throw error;
  }
}

/**
 * Main function to orchestrate the commit message generation process.
 * @returns {Promise<string>} The generated commit message.
 */
export async function generateCommitMessage() {
  // 1. Get the diff of staged changes
  const diff = getStagedDiff();

  // 2. TODO: Pass the diff to an LLM for message generation
  // For now, we'll return a placeholder.
  console.log('Staged diff received. (LLM generation is not yet implemented)');

  // 3. Return a placeholder message
  return "refactor: add initial project structure and command-line interface";
}
