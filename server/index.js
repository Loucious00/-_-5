require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { dispatchCommand } = require('./commands-loader');

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const PORT = process.env.PORT || 3000;

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) return res.status(200).send(challenge);
  return res.sendStatus(403);
});

app.post('/webhook', async (req, res) => {
  try {
    const body = req.body;
    if (!body || !body.entry) return res.sendStatus(400);

    for (const entry of body.entry) {
      if (!entry.changes) continue;
      for (const change of entry.changes) {
        const value = change.value || {};
        const messages = value.messages || [];
        for (const msg of messages) {
          const from = msg.from;
          const text = (msg.text && msg.text.body) ? msg.text.body : (msg.caption || '');
          const ctx = { from, text, message: msg };
          dispatchCommand(ctx).catch(err => console.error('dispatch error', err));
        }
      }
    }
    res.status(200).send('EVENT_RECEIVED');
  } catch (e) {
    console.error('Webhook error', e);
    res.sendStatus(500);
  }
});

app.post('/admin/reload', async (req, res) => {
  try {
    const loader = require('./commands-loader');
    loader.reload();
    return res.status(200).send({ ok: true, message: 'Commands reloaded' });
  } catch (e) {
    return res.status(500).send({ ok: false, error: e.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));