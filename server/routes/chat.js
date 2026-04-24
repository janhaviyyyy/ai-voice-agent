import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/chat", async (req, res) => {
  const { message } = req.body;

  console.log("Route hit");
  console.log(message);

  try {
    // 1️⃣ Call OpenAI
    const openaiRes = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: message }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const aiText = openaiRes.data.choices[0].message.content;

    console.log("AI Response:", aiText);

    // 2️⃣ Call ElevenLabs
    const ttsRes = await axios.post(
      "https://api.elevenlabs.io/v1/text-to-speech/lnIpQcZuikKim3oNdYlP",
      {
        text: aiText,
        model_id: "eleven_monolingual_v1",
      },
      {
        headers: {
          "xi-api-key": process.env.ELEVENLABS_API_KEY,
          "Content-Type": "application/json",
          accept: "audio/mpeg",
        },
        responseType: "arraybuffer",
      }
    );

    // Convert audio to base64
    const audioBase64 = Buffer.from(ttsRes.data).toString("base64");

    // Final response
    res.json({
      text: aiText,
      audio: audioBase64,
    });

  } catch (error) {
    console.error("❌ ERROR START");

    if (error.response) {
      console.error("Status:", error.response.status);

      try {
        const decoded = Buffer.from(error.response.data).toString();
        console.error("Error Message:", decoded);
      } catch (e) {
        console.error("Raw Error:", error.response.data);
      }

    } else {
      console.error("General Error:", error.message);
    }

    console.error("❌ ERROR END");

    res.status(500).send("Something went wrong");
  }
});

export default router;