/**
 * Adapter for interacting with a local Large Language Model (LLM).
 * This implementation assumes a local server is running that exposes a
 * generating endpoint, for example via Ollama or a similar tool.
 */

const axios = require('axios');

/**
 * Generates a commit message using a local LLM instance.
 * @param {string} diff - The git diff to base the commit message on.
 * @param {object} options - Configuration options for the LLM.
 * @returns {Promise<string>} A promise that resolves to the generated commit message.
 */
async function generate(diff, options) {
  const { modelName, apiUrl } = options;

  const prompt = `Based on the following git diff, generate a conventional commit message. The message should be concise and in the format 'type: scope: description'.\n\nDiff:\n${diff}\n\nMessage:`;

  try {
    const response = await axios.post(apiUrl, {
      model: modelName,
      prompt: prompt,
      stream: false
    });

    // Different local LLM APIs might structure their response differently.
    // We'll try to be flexible here. Common keys are 'response' or 'message'.
    if (response.data && response.data.response) {
      return response.data.response.trim();
    }

    // Handle potential 'message' content block
    if (response.data && response.data.message && response.data.message.content) {
      return response.data.message.content.trim();
    }

    throw new Error('Invalid response structure from local LLM API.');
  } catch (error) {
    console.error('Error communicating with local LLM:', error.message);
    if (error.response) {
      console.error('API responded with:', error.response.status, error.response.data);
    }
    throw new Error('Failed to generate commit message with local LLM.');
  }
}

module.exports = { generate };
