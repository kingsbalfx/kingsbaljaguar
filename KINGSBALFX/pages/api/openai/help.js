import OpenAI from "openai";
import { HELP_PROMPTS } from "../../lib/openai_prompts";
export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(500).json({ error: "OPENAI_API_KEY not set" });
  const client = new OpenAI({ apiKey: key });
  const {
    promptType = "general",
    context = "",
    code = "",
    error = "",
  } = req.body;
  const prompt =
    promptType === "troubleshoot"
      ? HELP_PROMPTS.troubleshoot(code || "", error || "")
      : HELP_PROMPTS.general(context || "");
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 700,
    });
    const answer = response.choices?.[0]?.message?.content || "";
    return res.status(200).json({ answer });
  } catch (err) {
    console.error("OpenAI error", err);
    return res
      .status(500)
      .json({ error: "OpenAI request failed", details: err.message });
  }
}
