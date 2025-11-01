class WebAdapter {
    /**
     * @param {object} config - The adapter configuration object.
     * @param {string} config.apiKey - The API key for the web service.
     * @param {string} config.apiUrl - The URL of the web service endpoint.
     * @param {string} [config.model] - The model name to use (e.g., 'gpt-4').
     */
    constructor({ apiKey, apiUrl, model }) {
        if (!apiKey || !apiUrl) {
            throw new Error('WebAdapter requires apiKey and apiUrl in its configuration.');
        }
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
        this.model = model || 'default-model'; // Use a default model if none is specified
    }

    /**
     * Generates a commit message by sending the diff to a web API.
     * @param {string} diff - The git diff to be analyzed.
     * @returns {Promise<string>} The generated commit message.
     */
    async generateMessage(diff) {
        console.log('Calling web API to generate commit message...');
        console.log(`Using model: ${this.model} at ${this.apiUrl}`);
        // This is a mock implementation. In a real scenario, you'd use a library like `axios`.
        // e.g., const response = await axios.post(this.apiUrl, { diff, model: this.model }, { headers: { 'Authorization': `Bearer ${this.apiKey}` } });
        // return response.data.message;

        // Mock response for demonstration purposes
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network latency
        return `feat: web-generated commit message for changes: ${diff.substring(0, 30).trim()}...`;
    }
}

module.exports = WebAdapter;
