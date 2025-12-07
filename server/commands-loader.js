const fs = require('fs');
const path = require('path');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 60 });

const commandsDir = path.join(__dirname, 'commands');
const sendTextModule = require('./whatsapp');
const openaiModule = require('./openai');

function loadCommands() {
  const files = fs.readdirSync(commandsDir).filter(f => f.endsWith('.js'));
  const map = new Map();
  for (const file of files) {
    try {
      const c = require(path.join(commandsDir, file));
      if (c && c.name && typeof c.handler === 'function') {
        map.set(c.name.toLowerCase(), c);
      }
    } catch (e) {
      console.error('Error loading command', file, e.message);
    }
  }
  return map;
}

let commandsMap = loadCommands();

function reload() {
  const files = fs.readdirSync(commandsDir).filter(f => f.endsWith('.js'));
  for (const file of files) {
    const full = path.join(commandsDir, file);
    delete require.cache[require.resolve(full)];
  }
  commandsMap = loadCommands();
}

async function dispatchCommand(ctx) {
  const text = (ctx.text || '').trim();
  if (!text.startsWith('/')) return null;
  const parts = text.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);
  const entry = commandsMap.get(cmd);
  const key = `rate_${ctx.from}`;
  const count = cache.get(key) || 0;
  const max = parseInt(process.env.RATE_LIMIT_PER_MIN || '30', 10);
  if (count >= max) {
    await sendTextModule.sendText(ctx.from, 'Trop de commandes envoyées — attends une minute.');
    return;
  }
  cache.set(key, count + 1, 60);
  if (!entry) {
    await sendTextModule.sendText(ctx.from, `Commande ${cmd} non trouvée. Envoie /menu.`);
    return;
  }
  const helpers = {
    sendText: sendTextModule.sendText,
    sendButtons: sendTextModule.sendInteractiveButtons,
    askOpenAI: openaiModule.askOpenAI
  };
  try {
    await entry.handler({ from: ctx.from, args, text, message: ctx.message }, helpers);
  } catch (e) {
    console.error('Erreur exec commande', cmd, e);
    await sendTextModule.sendText(ctx.from, 'Erreur lors de l\'exécution de la commande.');
  }
}

module.exports = { dispatchCommand, reload, loadCommands };