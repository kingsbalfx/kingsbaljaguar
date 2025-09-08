export default async function handler(req, res) {
  // Basic proxy to call OpenAI from server (requires OPENAI_API_KEY in env)
  const prompt = req.body?.prompt || "";
  if (!process.env.OPENAI_API_KEY)
    return res.status(500).json({ error: "OpenAI key not configured" });
  // Implement server-side call to OpenAI here using fetch/axios.
  res
    .status(200)
    .json({
      reply:
        "This is a placeholder. Configure OPENAI_API_KEY and implement the call.",
    });
}
