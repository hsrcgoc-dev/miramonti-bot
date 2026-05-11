const express = require("express");

const router = express.Router();

const sendMessage = require("../services/messenger");
const generateAIResponse = require("../services/ollama");
const handleFlow = require("../services/flowEngine");

router.get("/", (req, res) => {

  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  res.sendStatus(403);
});

router.post("/", async (req, res) => {

  const body = req.body;

  if (body.object === "page") {

    for (const entry of body.entry) {

      const webhookEvent = entry.messaging[0];

      const senderId = webhookEvent.sender.id;

      // USER MESSAGE
      if (webhookEvent.message?.text) {

        const userMessage = webhookEvent.message.text;

        console.log("User:", userMessage);

        // RULE-BASED FLOW
        const flowReply = handleFlow(userMessage);

        if (flowReply) {

          await sendMessage(senderId, flowReply);

        } else {

          // AI FALLBACK
          const aiReply = await generateAIResponse(userMessage);

          await sendMessage(senderId, aiReply);
        }
      }
    }

    return res.sendStatus(200);
  }

  res.sendStatus(404);
});

module.exports = router;