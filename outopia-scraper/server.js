const express = require("express");
const OpenAI = require("openai");
const supabase = require("./supabaseClient");

const app = express();
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function embed(text) {
  const res = await client.embeddings.create({
    model: "text-embedding-3-small",
    input: text
  });

  return res.data[0].embedding;
}

// app.post("/search", async (req, res) => {
//   const { query } = req.body;

//   const vector = await embed(query);

//   const { data } = await supabase.rpc("match_products", {
//     query_embedding: vector,
//     match_threshold: 0.2,
//     match_count: 10
//   });

//   res.json(data);
// });

app.post("/search", async (req, res) => {
  try {
    const { query } = req.body;

    const vector = await embed(query);

    const { data, error } = await supabase.rpc("match_products", {
      query_embedding: vector,
      match_threshold: 0.2,
      match_count: 10
    });

    if (error) return res.status(500).json(error);

    res.json(data || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});