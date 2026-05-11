const axios = require("axios");

async function generateAIResponse(userMessage) {

  const response = await axios.post(
    "http://localhost:11434/api/generate",
    {
      model: "llama3",
      prompt: `
You are a professional real estate assistant for Miramonti Green Residences.

Rules:
- Be concise
- Sound natural
- Encourage site viewing
- Do not invent prices
- Ask follow-up questions

User: ${userMessage}
      `,
      stream: false
    }
  );

  return response.data.response;
}

module.exports = generateAIResponse;