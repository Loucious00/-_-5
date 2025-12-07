# The Clown x5 - WhatsApp Bot (Anita-style, Fun/Togo)
Ce dépôt contient le projet server Node.js pour "The Clown x5", un bot WhatsApp avec 1500 commandes pré-générées en style fun (Togo).

## Rappels
- Remplace `.env` variables (WHATSAPP_TOKEN, PHONE_NUMBER_ID, VERIFY_TOKEN).
- Pour tester localement, utilise ngrok: `ngrok http 3000` et configure le webhook URL sur Meta Developer.

## Commandes utiles
- `/cmd0001` ... `/cmd1500` : commandes fun auto-générées.
- `/hello` : exemple personnalisé.

## Déploiement sur Render (étapes simplifiées)
1. Crée un compte sur https://render.com.
2. Crée un nouveau service Web Service -> Connecte ton dépôt GitHub contenant ce projet.
3. Branche la branche principale, Build Command: `npm install`, Start Command: `npm start`.
4. Ajoute les variables d'environnement dans Render: WHATSAPP_TOKEN, PHONE_NUMBER_ID, VERIFY_TOKEN, PORT (3000), OPENAI_API_KEY (optionnel).
5. Déploie. Render fournira une URL HTTPS. Utilise cette URL pour webhook dans Meta Developer.

## Générer les 1500 commandes
Exécute dans `/server`:
```bash
npm install
npm run gen-commands
```

Ensuite, tu peux modifier des fichiers dans `server/commands/` et POST `/admin/reload` pour recharger.

---
Bonne chance! — Si tu veux, je peux:
- Générer un ZIP prêt à télécharger (je le fais maintenant),
- Ou créer et pousser directement dans un repo GitHub (si tu me donnes accès),
- Ou te guider pas-à-pas pour configurer Render via Termux.
