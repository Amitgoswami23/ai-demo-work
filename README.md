# Outopia AI Commerce System

## Features
- Product scraping (Outopia)
- OpenAI commerce format
- Supabase + pgvector storage
- Semantic search API
- Telegram bot integration
--- add read me

---

## Setup

### 1. Install dependencies
npm install

### 2. Environment variables
SUPABASE_URL=
SUPABASE_KEY=
OPENAI_API_KEY=
TELEGRAM_BOT_TOKEN=

---

## Run pipeline

### Step 1: Scrape
node scrape.js

### Step 2: Convert
node convert.js

### Step 3: Upload + embed
node upload.js

### Step 4: Start API
node server.js

### Step 5: Run Telegram bot
node bot.js

---

## API

POST /search
{
  "query": "men shoe under 100"
}

---

## Tech stack
- Node.js
- Playwright / Shopify API
- OpenAI embeddings
- Supabase pgvector
- Telegram Bot API
