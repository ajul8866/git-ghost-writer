import { execSync } from 'child_process';

/**
 * Gets the diff of all currently staged files.
 * @returns {string} The staged diff.
 */
export function getStagedChanges() {
    try {
        // 'git diff --cached' shows the changes between the index and the current HEAD.
        const diff = execSync('git diff --cached --no-color', { encoding: 'utf-8' });
        return diff;
    } catch (error) {
        // The command exits with a non-zero status if the repository is in a weird state.
        // Or if it's not a git repo at all. We'll re-throw to let the caller handle it.
        // Specifically, it returns status 128 if not in a git repo.
        // It returns status 1 if no staged changes exist.
        if (error.status === 1) {
             return '';
        }
        throw new Error(`Failed to get staged changes: ${error.message}`);
    }
}
