const axios = require('axios');
const API_VERSION = process.env.API_VERSION || 'v20.0';
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;

if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
  console.warn('WHATSAPP_TOKEN or PHONE_NUMBER_ID not set in env.');
}

async function sendText(to, text) {
  const url = `https://graph.facebook.com/${API_VERSION}/${PHONE_NUMBER_ID}/messages`;
  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: text }
  };
  const resp = await axios.post(url, payload, { headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` } });
  return resp.data;
}

async function sendInteractiveButtons(to, bodyText, buttons = []) {
  const url = `https://graph.facebook.com/${API_VERSION}/${PHONE_NUMBER_ID}/messages`;
  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: bodyText },
      action: { buttons: buttons.map((b, i) => ({ type: 'reply', reply: { id: `btn_${i}`, title: b } })) }
    }
  };
  const resp = await axios.post(url, payload, { headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` } });
  return resp.data;
}

module.exports = { sendText, sendInteractiveButtons };