const axios = require("axios");

async function sendMessage(recipientId, text) {

  await axios.post(
    "https://graph.facebook.com/v19.0/me/messages",
    {
      recipient: {
        id: recipientId
      },
      message: {
        text: text
      }
    },
    {
      params: {
        access_token: process.env.PAGE_ACCESS_TOKEN
      }
    }
  );
}

module.exports = sendMessage;