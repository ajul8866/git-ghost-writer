const { loadConfig, getAdapterConfig } = require('./config');
const LocalAdapter = require('./adapters/localAdapter');
const WebAdapter = require('./adapters/webAdapter');

/**
 * Creates and returns an LLM instance based on the project configuration.
 * It dynamically loads the appropriate adapter.
 * @returns {Promise<object>} An instance of the configured LLM adapter.
 */
async function createLlm() {
    const config = await loadConfig();
    const { adapterType } = config;

    if (!adapterType) {
        throw new Error('LLM adapterType is not configured. Please set it in git-ghost-writer.config.json.');
    }

    const adapterConfig = getAdapterConfig(config);

    switch (adapterType) {
        case 'local':
            if (!adapterConfig || !adapterConfig.modelPath) {
                throw new Error('Configuration for the Local adapter is missing or incomplete. Please specify local.modelPath.');
            }
            return new LocalAdapter(adapterConfig);
        case 'web':
            if (!adapterConfig || !adapterConfig.apiKey || !adapterConfig.apiUrl) {
                throw new Error('Configuration for the Web adapter is missing or incomplete. Please specify web.apiKey and web.apiUrl.');
            }
            return new WebAdapter(adapterConfig);
        default:
            // This is a safeguard, as getAdapterConfig also validates types.
            throw new Error(`Unknown LLM adapter type: '${adapterType}'`);
    }
}

module.exports = {
    createLlm,
};
