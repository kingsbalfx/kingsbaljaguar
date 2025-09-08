import Twilio from "twilio";
export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  const { identity, room } = req.body;
  const accountSid = process.env.TWILIO_SID;
  const apiKey = process.env.TWILIO_API_KEY_SID;
  const apiSecret = process.env.TWILIO_API_KEY_SECRET;
  if (!accountSid || !apiKey || !apiSecret)
    return res
      .status(500)
      .json({
        error:
          "Twilio keys not configured. Set TWILIO_SID, TWILIO_API_KEY_SID, TWILIO_API_KEY_SECRET in env.",
      });
  try {
    const AccessToken = Twilio.jwt.AccessToken;
    const VideoGrant = AccessToken.VideoGrant;
    const token = new AccessToken(accountSid, apiKey, apiSecret, { identity });
    token.addGrant(new VideoGrant({ room }));
    res.status(200).json({ token: token.toJwt() });
  } catch (err) {
    console.error("Twilio token error", err);
    res.status(500).json({ error: "failed to create token" });
  }
}
