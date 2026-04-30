import axios from 'axios';
import API_BASE_URL from "../config/api";


const API_URL = `${API_BASE_URL}/api`;

/**
 * AI Service for backend communication
 */
const aiService = {
  /**
   * Send text to AI for intent recognition and execution
   * @param {string} text - The user's input
   * @returns {Promise<Object>} - The AI response (intent, reply, data)
   */
  async executeCommand(text) {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_URL}/assistant/execute`, 
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Backend returns FeatureResponse<ParseResponse>
      const aiResponse = response.data.data;

      return {
        intent: aiResponse.intent.toLowerCase(),
        entities: aiResponse.entities,
        reply: aiResponse.reply
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error;
    }
  }
};

export default aiService;
