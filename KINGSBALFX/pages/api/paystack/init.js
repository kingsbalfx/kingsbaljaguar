import axios from "axios";
export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  const { email, amount, reference, callback_url } = req.body;
  if (!process.env.PAYSTACK_SECRET)
    return res.status(500).json({ error: "PAYSTACK_SECRET not configured" });
  try {
    const resp = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email,
        amount,
        reference,
        callback_url,
      },
      {
        headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET}` },
      },
    );
    return res.status(200).json(resp.data);
  } catch (err) {
    console.error(
      "Paystack init error",
      err.response ? err.response.data : err.message,
    );
    return res
      .status(500)
      .json({
        error: "Paystack init failed",
        details: err.response?.data || err.message,
      });
  }
}
