# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the bot

```bash
node bot.js
```

No build step — this is a plain ESM Node.js project (`"type": "module"`).

## Architecture

The entire bot lives in a single file: `bot.js`.

- **[grammy](https://grammy.dev/)** handles the Telegram Bot API. The bot is initialized with `new Bot(token)` and driven by `bot.start()`.
- **[@giphy/js-fetch-api](https://github.com/Giphy/giphy-js)** (`GiphyFetch`) is used to search GIFs via the Giphy API.
- **uuid** generates unique IDs for inline query result items.

Two handlers are registered:
1. `message` — echoes "Hello World!" to any direct message.
2. `inline_query` — searches Giphy for the query text and returns up to 40 GIF results via `ctx.answerInlineQuery`.

## Credentials

API keys are stored in `credentials.json` (gitignored). Expected shape:

```json
{
  "telegram": "<Telegram Bot token>",
  "giphy": "<Giphy API key>"
}
```

The file is imported directly via a JSON import assertion (`import ... with { type: 'json' }`).
