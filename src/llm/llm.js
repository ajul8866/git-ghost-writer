const config = require('../config');
const localAdapter = require('./adapters/localAdapter');
const webAdapter = require('./adapters/webAdapter');

/**
 * Generates a commit message by selecting and using the appropriate LLM adapter.
 * It determines which adapter to use based on the project's configuration.
 *
 * @param {string} diff - The git diff to use as context for the message.
 * @returns {Promise<string>} The generated commit message.
 * @throws {Error} If the LLM provider in the config is not supported or an API call fails.
 */
async function generateCommitMessage(diff) {
  const llmConfig = config.getLlmConfig();

  if (!llmConfig || !llmConfig.provider) {
    throw new Error('LLM provider is not configured. Please check your .git-ghost-writer.json file.');
  }

  let adapter;
  let options;

  switch (llmConfig.provider.toLowerCase()) {
    case 'local':
      adapter = localAdapter;
      options = {
        modelName: llmConfig.modelName || 'codegemma', // A sensible default for local models
        apiUrl: llmConfig.apiUrl || 'http://localhost:11434/api/generate'
      };
      break;
    case 'web':
      adapter = webAdapter;
      // Ensure required web API config is present
      if (!llmConfig.apiKey || !llmConfig.apiUrl || !llmConfig.model) {
        throw new Error('Web API provider is configured, but `apiKey`, `apiUrl`, or `model` is missing.');
      }
      options = {
        apiKey: llmConfig.apiKey,
        apiUrl: llmConfig.apiUrl,
        model: llmConfig.model
      };
      break;
    default:
      throw new Error(`Unsupported LLM provider: ${llmConfig.provider}. Supported providers are 'local' and 'web'.`);
  }

  console.log(`Using '${llmConfig.provider}' LLM provider to generate commit message...`);
  return adapter.generate(diff, options);
}

module.exports = {
  generateCommitMessage
};
