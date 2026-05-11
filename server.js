require("dotenv").config();

const express = require("express");

const webhookRoutes = require("./routes/webhook");

const app = express();

app.use(express.json());

app.use("/webhook", webhookRoutes);

app.get("/", (req, res) => {
  res.send("Miramonti Bot Running");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});