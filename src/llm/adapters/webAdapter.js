/**
 * Adapter for interacting with a web-based Large Language Model (LLM) API.
 * This is a generic adapter that can be configured for various providers
 * like OpenAI, Anthropic, etc., by setting the appropriate endpoint and
 * authorization token.
 */

const axios = require('axios');

/**
 * Generates a commit message using a web-based LLM API.
 * @param {string} diff - The git diff to base the commit message on.
 * @param {object} options - Configuration options for the API.
 * @returns {Promise<string>} A promise that resolves to the generated commit message.
 */
async function generate(diff, options) {
  const { apiUrl, apiKey, model } = options;

  // This prompt is designed to be effective for models like GPT-3.5/4.
  const prompt = `You are an expert developer. Write a concise and meaningful commit message for the following git diff, using the conventional commit format (e.g., 'feat: add user login endpoint').\n\n--- Git Diff ---\n${diff}\n--- End of Diff ---\n\nCommit message:`;

  try {
    const response = await axios.post(apiUrl, {
      model: model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 100
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.data && response.data.choices && response.data.choices[0] && response.data.choices[0].message) {
      return response.data.choices[0].message.content.trim();
    }

    throw new Error('Invalid response structure from web LLM API.');
  } catch (error) {
    console.error('Error communicating with web LLM API:', error.message);
    if (error.response) {
      console.error('API responded with:', error.response.status, error.response.data);
    }
    throw new Error('Failed to generate commit message with web LLM API.');
  }
}

module.exports = { generate };
