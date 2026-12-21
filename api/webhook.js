import { Bot, webhookCallback, InlineKeyboard } from 'grammy';

const bot = new Bot(process.env.BOT_TOKEN);

bot.command('start', (ctx) =>
  ctx.reply('Твой календарь 📅', {
    reply_markup: new InlineKeyboard().webApp('Открыть календарь', process.env.WEBAPP_URL),
  })
);

export default webhookCallback(bot, 'https');
