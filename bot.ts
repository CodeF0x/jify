import { Bot } from 'grammy';
import type { InlineQueryResultMpeg4Gif } from 'grammy/types';
import { GifsResult, GiphyFetch } from '@giphy/js-fetch-api';
import { v4 as uuidv4 } from 'uuid';
import credentials from './credentials.json' with { type: 'json' };

const bot: Bot = new Bot(credentials.telegram);
const gifSearch: GiphyFetch = new GiphyFetch(credentials.giphy);

bot.on('message', ctx => ctx.reply('Tag me in any chat to search for GIFs! Write "@jifybot <search term>".'));

bot.on('inline_query', async ctx => {
    const query: string = ctx.inlineQuery.query;

    if (!query) {
        return ctx.answerInlineQuery([], { cache_time: 0 });
    }

    const gifs: GifsResult = await gifSearch.search(query, { limit: 50 });

    const results: InlineQueryResultMpeg4Gif[] = gifs.data.map((gif) => ({
        type: 'mpeg4_gif',
        id: uuidv4(),
        title: gif.title,
        mpeg4_url: gif.images.original_mp4.mp4,
        mpeg4_width: gif.images.original_mp4.width,
        mpeg4_height: gif.images.original_mp4.height,
        thumbnail_url: gif.images.fixed_height_still.url,
        thumbnail_mime_type: 'image/gif',
    }));

    await ctx.answerInlineQuery(results, { cache_time: 0 });
});

bot.catch((err) => console.error('Bot error:', err));

bot.start();
