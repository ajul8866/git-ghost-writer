const fs = require('fs').promises;
const path = require('path');

const DEFAULT_CONFIG_PATH = path.join(process.cwd(), '.git-ghost-writer.json');

const DEFAULT_CONFIG = {
  model: 'gpt-3.5-turbo',
  apiUrl: null,
  apiKey: null,
  prompt: `Generate a concise commit message in the conventional commit format for the following git diff.
The commit message should have a type (e.g., 'feat', 'fix', 'refactor', 'docs', 'style', 'test', 'chore') and a short, imperative description.
Provide only the commit message itself, without any additional explanation.

Diff:\n{{diff}}`,
  dryRun: false,
};

/**
 * Loads configuration from a specified path, merging with defaults.
 * @param {string} configPath The path to the configuration file.
 * @returns {Promise<object>} The loaded and merged configuration object.
 */
async function loadConfig(configPath = DEFAULT_CONFIG_PATH) {
  try {
    const userConfig = JSON.parse(await fs.readFile(configPath, 'utf-8'));
    return { ...DEFAULT_CONFIG, ...userConfig };
  } catch (error) {
    if (error.code === 'ENOENT') {
      // Config file not found, return defaults
      return DEFAULT_CONFIG;
    }
    throw new Error(`Failed to load or parse config at ${configPath}: ${error.message}`);
  }
}

module.exports = {
  loadConfig,
  DEFAULT_CONFIG,
  DEFAULT_CONFIG_PATH,
};
