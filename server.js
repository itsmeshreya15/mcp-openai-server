import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Health check
app.get("/mcp/health", (req, res) => {
  res.json({ status: "healthy", version: "1.0.0" });
});

// Tool: Get OpenAI Models
app.get("/mcp/tools/openai_models", async (req, res) => {
  try {
    const response = await axios.get("https://api.openai.com/v1/models", {
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`
      }
    });

    const models = response.data.data.map(m => m.id);

    res.json({
      tool: "openai_models",
      status: "success",
      data: models
    });

  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch models",
      details: error.message
    });
  }
});

// Tool: Chat
app.post("/mcp/tools/openai_chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: message }]
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`
        }
      }
    );

    res.json({
      tool: "openai_chat",
      status: "success",
      reply: response.data.choices[0].message.content
    });

  } catch (error) {
    res.status(500).json({
      error: "Chat failed",
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`MCP Server running on http://localhost:${PORT}`);
});