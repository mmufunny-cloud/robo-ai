import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "8mb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }));
app.use(express.static(path.join(__dirname, "public")));

const apiKey = process.env.OPENAI_API_KEY;
const client = apiKey ? new OpenAI({ apiKey }) : null;
const model = process.env.OPENAI_MODEL || "gpt-6-luna";

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(client) });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "AI connection abhi configure nahi hai. Server par OPENAI_API_KEY set karna hoga."
      });
    }

    const { message, history = [], imageData, mode = "chat" } = req.body ?? {};
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Apna message likhein." });
    }
    if (message.length > 6000) {
      return res.status(400).json({ error: "Message bahut lamba hai. Kripya chhota message bhejein." });
    }

    const safeHistory = Array.isArray(history)
      ? history.slice(-8).filter(x =>
          x && ["user", "assistant"].includes(x.role) &&
          typeof x.content === "string" && x.content.length <= 3000
        )
      : [];

    const modeInstructions = {
      chat: "You are ROBO AI, a helpful, friendly assistant. Reply in the language used by the user, especially Hindi or English. Be clear and age-appropriate.",
      creator: "You are ROBO AI Creator Studio. Help create original YouTube and Facebook titles, descriptions, tags and hashtags. Do not claim to have watched a video unless the user provides it or an image."
    };
    const instructions = modeInstructions[mode] || modeInstructions.chat;

    const content = [{ type: "input_text", text: message.trim() }];
    if (typeof imageData === "string" && imageData.startsWith("data:image/") && imageData.length < 5_500_000) {
      content.push({ type: "input_image", image_url: imageData });
    }

    const input = [
      ...safeHistory.map(item => ({ role: item.role, content: item.content })),
      { role: "user", content }
    ];

    const response = await client.responses.create({
      model,
      instructions,
      input,
      max_output_tokens: 900
    });

    const answer = response.output_text?.trim();
    if (!answer) return res.status(502).json({ error: "AI se khaali jawab mila. Dobara koshish karein." });
    res.json({ answer });
  } catch (error) {
    console.error("ROBO AI request failed:", error?.status || error?.name || "unknown");
    res.status(500).json({ error: "Jawab laane mein dikkat hui. Server settings check karke dobara koshish karein." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => {
  console.log(`ROBO AI running on port ${port}`);
});
