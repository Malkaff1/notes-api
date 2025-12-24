const express = require("express");
const { createClient } = require("redis");

const app = express();
app.use(express.json());


const redisUrl = process.env.REDIS_URL || "redis://redis:6379";
const client = createClient({ url: redisUrl });

client.on("error", (err) => console.error("Redis error:", err));

(async () => {
  await client.connect();
  console.log("Connected to Redis:", redisUrl);
})();


app.get("/health", async (req, res) => {
  try {
    await client.ping();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) });
  }
});


app.post("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { text } = req.body;

  if (!text) return res.status(400).json({ error: "text is required" });

  await client.set(`note:${id}`, text);
  res.json({ saved: true, id, text });
});


app.get("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const text = await client.get(`note:${id}`);

  if (!text) return res.status(404).json({ error: "not found" });
  res.json({ id, text });
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`API running on port ${port}`);
});
