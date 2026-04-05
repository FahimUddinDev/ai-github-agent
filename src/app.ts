import express from "express";
import { githubWebhook } from "./controllers/github.controller";

const app = express();

// IMPORTANT: GitHub sends JSON
app.use(express.json());

app.post("/webhook/github", githubWebhook);

app.get("/", (req, res) => {
  res.send("AI GitHub Agent Running 🚀");
});

export default app;
