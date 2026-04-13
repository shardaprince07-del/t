import express from "express";
import axios from "axios";

const app = express();
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.status(200).send("Respeecher Theo middleware is running");
});

app.post("/", async (req, res) => {
  try {
    const text =
      req.body?.message?.text ||
      req.body?.text ||
      "Hello";

    const response = await axios.post(
      "https://api.respeecher.com/v1/public/tts/en-rt/tts/bytes",
      {
        transcript: text,
        voice: {
          id: "theo"
        }
      },
      {
        headers: {
          "X-API-Key": process.env.RESPEECHER_KEY,
          "Content-Type": "application/json"
        },
        responseType: "arraybuffer",
        timeout: 30000
      }
    );

    res.set("Content-Type", "audio/wav");
    res.send(response.data);
  } catch (error) {
    console.error(
      "Respeecher error:",
      error.response?.status,
      error.response?.data?.toString?.() || error.message
    );
    res.status(500).send("error");
  }
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Respeecher Theo server running on port ${port}`);
});
