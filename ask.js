const { OpenAI } = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Gunakan metode POST" });
  }

  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Pertanyaan tidak boleh kosong." });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: question }],
      temperature: 0.2,
    });

    const answer = completion.choices[0].message.content;
    return res.status(200).json({ answer });
  } catch (err) {
    console.error("OpenAI Error:", err.message);
    return res.status(500).json({ error: "Gagal memproses permintaan." });
  }
}