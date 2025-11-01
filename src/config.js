const fs = require('fs').promises;
const path = require('path');
const os = require('os');
const CONFIG_FILE_NAME = 'git-ghost-writer.config.json';

/**
 * Finds the project's root directory by searching for a `.git` folder.
 * Starts from the current working directory and traverses up.
 * @returns {Promise<string|null>} The path to the project root, or null if not found.
 */
async function findProjectRoot() {
    let currentDir = process.cwd();
    const { root } = path.parse(currentDir);

    while (currentDir !== root) {
        const gitPath = path.join(currentDir, '.git');
        try {
            await fs.access(gitPath);
            return currentDir;
        } catch (error) {
            // .git folder not found, continue up the tree
        }
        currentDir = path.dirname(currentDir);
    }

    return null; // Should not happen in a valid git repository
}

/**
 * Loads the configuration from the project's root directory.
 * @returns {Promise<object>} The loaded configuration object.
 */
async function loadConfig() {
    const projectRoot = await findProjectRoot();
    const configPath = path.join(projectRoot, CONFIG_FILE_NAME);

    try {
        const configFileContent = await fs.readFile(configPath, 'utf-8');
        return JSON.parse(configFileContent);
    } catch (error) {
        if (error.code === 'ENOENT') {
            // Config file not found, return default empty config
            return {};
        }
        // For other errors (e.g., invalid JSON), re-throw
        console.error(`Error reading configuration file at ${configPath}:`, error);
        process.exit(1);
    }
}

/**
 * Retrieves configuration specific to the chosen LLM adapter.
 * @param {object} globalConfig - The main configuration object.
 * @returns {object|null} The adapter-specific configuration, or null if not set.
 */
function getAdapterConfig(globalConfig) {
    const adapterType = globalConfig.adapterType;
    if (!adapterType) {
        return null;
    }

    // Ensure the adapterType itself is valid
    const validTypes = ['local', 'web'];
    if (!validTypes.includes(adapterType)) {
        console.error(`Invalid adapter type configured: '${adapterType}'.`);
        return null;
    }

    return globalConfig[`${adapterType}Config`] || null;
}

module.exports = {
    loadConfig,
    getAdapterConfig,
};
