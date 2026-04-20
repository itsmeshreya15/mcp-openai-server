# MCP OpenAI Server

A simple Model Context Protocol (MCP) server that connects AI tools with OpenAI.

## 🚀 Features

* List OpenAI models
* Chat with OpenAI
* Simple REST API structure

## 📦 Installation

```bash
git clone https://github.com/your-username/mcp-openai-server.git
cd mcp-openai-server
npm install
```

## ⚙️ Setup

Create a `.env` file:

```
OPENAI_API_KEY=your_api_key_here
```

## ▶️ Run

```bash
npm start
```

Server runs at:

```
http://localhost:3000
```

## 🔧 Endpoints

### Health

GET `/mcp/health`

### List Models

GET `/mcp/tools/openai_models`

### Chat

POST `/mcp/tools/openai_chat`

Body:

```json
{
  "message": "Hello AI"
}
```

## 📌 Notes

* Make sure you have OpenAI credits
* Use tools in n8n via MCP Client

---

Built for learning MCP architecture 🚀
