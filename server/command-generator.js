/**
 * Exécute: node command-generator.js
 * Crée 1500 fichiers dans ./commands/ nommés cmd0001.js ... cmd1500.js
 * Chaque fichier exporte: name, description, handler(ctx, helpers)
 * Les réponses seront en style 'Togo fun' (expressions locales légères & amicales).
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, 'commands');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR);

const TOTAL = 1500;

// small list of fun phrases (Togo-influenced, safe, non-offensive)
const phrases = [
  "Gbê! Eh, écoute ça:",
  "Hé wô, voilà une blague pour toi:",
  "Kakak! Petit fait sympa:",
  "Ah ah, devine quoi:",
  "Wéy, motivation du jour:"
];

for (let i = 1; i <= TOTAL; i++) {
  const id = String(i).padStart(4, '0');
  const name = `/cmd${id}`; // ex: /cmd0001
  const filename = path.join(OUT_DIR, `cmd${id}.js`);
  // choose pattern
  const p = phrases[i % phrases.length];
  const body = (i % 5 === 1) ? `${p} Pourquoi le code traverse la rue? Pour atteindre l'autre côté du bug!` :
               (i % 5 === 2) ? `${p} Saviez-vous que les poulpes ont 3 coeurs?` :
               (i % 5 === 3) ? `${p} Devine un nombre entre 1 et 10.` :
               (i % 5 === 4) ? `${p} 'Code is like humor. When you have to explain it, it’s bad.'` :
                              `${p} Continue comme ça — tu gères! 🚀`;
  const content = `// Command auto-generated: ${name}
module.exports = {
  name: '${name}',
  description: 'Commande auto ${name} — style The Clown x5 (Togo fun)',
  async handler(ctx, { sendText, askOpenAI }) {
    const from = ctx.from;
    await sendText(from, '${body.replace("'", "\'")}');
  }
};`;
  fs.writeFileSync(filename, content, { encoding: 'utf8' });
  if (i % 100 == 0) console.log('Created', filename);
}

console.log(`Génération terminée: ${TOTAL} commandes créées dans ./commands/`);
