const buf = require('buffer');
function SlowBuffer(size) {
  return buf.Buffer.alloc(size);
}
SlowBuffer.prototype = buf.Buffer.prototype;
global.SlowBuffer = SlowBuffer;
try {
  Object.defineProperty(buf, 'SlowBuffer', {
    value: SlowBuffer,
    configurable: true,
    writable: true
  });
} catch (_) {}

const TelegramBot = require('node-telegram-bot-api');
const dialogflow = require('./dialogflow');
const youtube = require('./youtube');

const token = 'AQUI VAI UM TOKEN GERADO PARA O PROJETO';
const bot = new TelegramBot(token, { polling: true });

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const incomingText = msg.text || '';

  const dfResponse = await dialogflow.sendMessage(chatId.toString(), incomingText);
  let textResponse = dfResponse.text;

  if (dfResponse.intent === 'Treino específico') {
    textResponse = await youtube.searchVideoURL(textResponse, dfResponse.fields.corpo.stringValue);
  }

  bot.sendMessage(chatId, textResponse);
});
