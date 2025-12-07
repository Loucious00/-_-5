const axios = require('axios');
const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) console.warn('OPENAI_API_KEY not set — commandes IA désactivées.');

async function askOpenAI(prompt) {
  if (!OPENAI_KEY) throw new Error('OpenAI key missing');
  const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Tu es un assistant WhatsApp utile et poli.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    max_tokens: 500
  }, { headers: { Authorization: `Bearer ${OPENAI_KEY}` } });
  return resp.data.choices[0].message.content.trim();
}

module.exports = { askOpenAI };