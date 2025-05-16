const { getStagedDiff } = require('./gitUtils');
const { getCommitMessage } = require('./llm');
const { getConfig } = require('./config');

const generateCommitMessage = async (dryRun = false) => {
  const diff = await getStagedDiff();
  if (!diff) {
    console.error('Error: No staged changes found. Stage your changes first.');
    process.exit(1);
  }

  let commitMessage;
  try {
    commitMessage = await getCommitMessage(diff);
  } catch (error) {
    console.warn('Warning: Could not generate commit message with LLM. Using fallback.');
    console.warn(`LLM Error: ${error.message}`);
    commitMessage = getFallbackCommitMessage(diff);
  }

  console.log(`\nGenerated commit message:\n---\n${commitMessage}\n---`);

  if (dryRun) {
    console.log('Dry-run mode: No commit was made.');
    return;
  }

  const { simpleGit } = await import('simple-git');
  const git = simpleGit();
  await git.commit(commitMessage);
  console.log('Changes committed successfully.');
};

function getFallbackCommitMessage(diff) {
  const lines = diff.split('\n');
  const deletedFiles = [];
  const newFiles = [];
  const modifiedFiles = new Set();

  lines.forEach(line => {
    if (line.startsWith('diff --git a/')) {
      const parts = line.split(' ');
      const oldFile = parts[2].substring(2);
      const newFile = parts[3].substring(2);
      if (oldFile === '/dev/null') {
        newFiles.push(newFile);
      } else if (newFile === '/dev/null') {
        deletedFiles.push(oldFile);
      } else {
        modifiedFiles.add(newFile);
      }
    }
  });

  let message = '';
  if (newFiles.length > 0 && deletedFiles.length === 0 && modifiedFiles.size === 0) {
    message = 'feat: add ' + newFiles.join(', ');
  } else if (deletedFiles.length > 0 && newFiles.length === 0 && modifiedFiles.size === 0) {
    message = 'feat: remove ' + deletedFiles.join(', ');
  } else {
    message = 'chore: update project files';
  }

  return message;
}

module.exports = {
  generateCommitMessage,
};