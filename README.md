### What and why?

jify (giphy pronounced entirely wrong) is a replacement for Telegram's native gif integration.

In June of 2026, it randomly and entirely stopped giving accurate results for search queries.

### How to use (and host)

Clone the repository onto your server / environment:

`git clone https://github.com/CodeF0x/jify`

Create a file `credentials.json` with both your Telegram bot token and giphy API token in the project's root:

```json
{
    "telegram": "TOKEN",
    "giphy": "TOKEN"
}
```

Then, run `node bot.js`.

Use it like you used "@gif" in the past, just with "@jifybot" instead.