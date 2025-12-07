module.exports = {
  name: '/hello',
  description: 'Exemple: dit bonjour en style The Clown x5',
  async handler(ctx, { sendText }) {
    const from = ctx.from;
    await sendText(from, 'Gbê! Moi c\'est The Clown x5 🤡 — dis /menu pour rigoler encore!');
  }
};