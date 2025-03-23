import axios from 'axios';

/**
 * Abstract class for a Language Model provider.
 */
class LLMProvider {
  /**
   * Generates a commit message based on the provided diff.
   * @param {string} diff - The git diff string.
   * @returns {Promise<string>} - A promise that resolves to the generated commit message.
   */
  async generateMessage(diff) {
    throw new Error('generateMessage method must be implemented by subclasses');
  }
}

/**
 * Local LLM provider (e.g., Ollama).
 */
class LocalLLM extends LLMProvider {
  constructor(apiUrl, model) {
    super();
    this.apiUrl = apiUrl;
    this.model = model;
  }

  async generateMessage(diff) {
    const prompt = `Generate a concise and conventional commit message for the following code changes. Use only the commit message, no explanation.\n\n${diff}`;
    console.error(`Querying local LLM at ${this.apiUrl} with model ${this.model}`);
    
    try {
        const response = await axios.post(`${this.apiUrl}/api/generate`, {
            model: this.model,
            prompt,
            stream: false
        });

        // Assuming Ollama's API, the response is in response.data.response
        // It might contain trailing newlines or quotes.
        let message = response.data.response.trim();
        if (message.startsWith('"') && message.endsWith('"')) {
            message = message.slice(1, -1);
        }

        return message;
    } catch (error) {
      console.error('Error communicating with local LLM:', error.message);
      throw new Error('Failed to generate message with local LLM.');
    }
  }
}

/**
 * Web API LLM provider (e.g., OpenAI, custom endpoint).
 */
class WebAPILLM extends LLMProvider {
  constructor(apiUrl, apiKey) {
    super();
    this.apiUrl = apiUrl;
    this.apiKey = apiKey;
  }

  async generateMessage(diff) {
    const prompt = `Generate a concise and conventional commit message for the following code changes. Use only the commit message, no explanation.\n\n${diff}`;
    console.error(`Querying web API at ${this.apiUrl}`);

    try {
        const response = await axios.post(
            this.apiUrl,
            {
                // This is a generic request body, may need adjustment for specific APIs
                model: "gpt-3.5-turbo-instruct", // Example model
                prompt,
                max_tokens: 50,
                temperature: 0.5
            },
            {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        // Assuming OpenAI's API, the response is in response.data.choices[0].text
        const message = response.data.choices[0].text.trim();
        return message;
    } catch (error) {
        console.error('Error communicating with web API:', error.response ? error.response.data : error.message);
        throw new Error('Failed to generate message with web API.');
    }
  }
}

/**
 * Factory function to get the appropriate LLM provider instance.
 * @param {object} config - The configuration object.
 * @returns {LLMProvider}
 */
export function getLLMProvider(config) {
    if (config.provider === 'local') {
        if (!config.localApiUrl || !config.localModel) {
            throw new Error('Local provider configuration is incomplete. Requires localApiUrl and localModel.');
        }
        return new LocalLLM(config.localApiUrl, config.localModel);
    }
    if (config.provider === 'webapi') {
        if (!config.webApiUrl || !config.webApiKey) {
            throw new Error('Web API provider configuration is incomplete. Requires webApiUrl and webApiKey.');
        }
        return new WebAPILLM(config.webApiUrl, config.webApiKey);
    }
    throw new Error(`Unsupported LLM provider: ${config.provider}`);
}
