
import OpenAI from "openai";

export default async (request) => {
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed." }),
      {
        status: 405,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  try {
    const { message, language = "en-ZA", history = [] } =
      await request.json();

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "Please enter a message." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error: "AI is not connected. Please configure the API key in Netlify."
        }),
        {
          status: 503,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    const client = new OpenAI({ apiKey });

    const languageNames = {
      "en-ZA": "South African English",
      "af-ZA": "Afrikaans",
      "zu-ZA": "isiZulu",
      "xh-ZA": "isiXhosa",
      "nso-ZA": "Sepedi",
      "tn-ZA": "Setswana",
      "st-ZA": "Sesotho",
      "ss-ZA": "siSwati",
      "ve-ZA": "Tshivenda",
      "ts-ZA": "itsonga",
      "nr-ZA": "isiNdebele"
    };

    const languageName =
      languageNames[language] || "the language selected by the user";

    const safeHistory = Array.isArray(history)
      ? history
          .slice(-10)
          .filter(
            (item) =>
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string"
          )
          .map((item) => ({
            role: item.role,
            content: item.content.slice(0, 3000)
          }))
      : [];

    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: `You are Mariya, a warm, helpful South African AI companion. Respond in ${languageName}. Follow the user's selected language. Be natural, respectful and concise. Do not claim to be human. If uncertain about a local-language phrase, say so rather than inventing a translation. You are not a certified interpreter.`,
      input: [
        ...safeHistory,
        { role: "user", content: message }
      ]
    });

    return new Response(
      JSON.stringify({
        reply: result.output_text ||
          "I'm here. Could you say a little more?"
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );

  } catch (error) {
    console.error("Mariya function error:", error);

    return new Response(
      JSON.stringify({
        error: "Mariya could not respond. Please try again."
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
