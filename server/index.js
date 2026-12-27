import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "Mariya AI" }));

app.post("/api/chat", async (req, res) => {
  try {
    const { message, language = "en-ZA", history = [] } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Please enter a message." });
    }
    if (!client) {
      return res.status(503).json({
        error: "AI is not connected yet. Add OPENAI_API_KEY to your .env file."
      });
    }

    const languageNames = {
      "en-ZA":"South African English", "af-ZA":"Afrikaans", "zu-ZA":"isiZulu",
      "xh-ZA":"isiXhosa", "nso-ZA":"Sepedi", "tn-ZA":"Setswana",
      "st-ZA":"Sesotho", "ss-ZA":"siSwati", "ve-ZA":"Tshivenda",
      "ts-ZA":"itsonga", "nr-ZA":"isiNdebele"
    };
    const languageName = languageNames[language] || "the language the user is using";
    const safeHistory = Array.isArray(history)
      ? history.slice(-10).filter(m => ["user", "assistant"].includes(m.role))
        .map(m => ({ role: m.role, content: String(m.content || "").slice(0, 3000) }))
      : [];

    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: `You are Mariya, a warm, helpful South African AI companion. Respond in ${languageName}. If the user writes in another language, follow their explicit selected language. Be natural, respectful and concise. Do not claim to be human. If you are uncertain about a local-language phrase, say so rather than inventing a translation. You are not a certified interpreter.`,
      input: [...safeHistory, { role: "user", content: message }]
    });
    res.json({ reply: result.output_text || "I'm here. Could you say a little more?" });
  } catch (error) {
    console.error("Mariya chat error:", error);
    res.status(500).json({ error: "Mariya could not respond. Please try again." });
  }
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => console.log(`Mariya API listening on http://localhost:${port}`));
