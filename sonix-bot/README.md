# SoniX V1 (Discord Security Bot)

Bot Discord modulaire orienté cybersécurité (Node.js + discord.js v14), avec :
- anti-spam
- détection raid (AI-style)
- détection de liens suspects
- score de sécurité serveur
- scan de risque utilisateur
- commandes slash

## 1) Prérequis

- Node.js 18+ (recommandé 20 LTS)
- Un bot Discord créé dans le Developer Portal
- Les intents activés côté Discord Developer Portal :
  - **SERVER MEMBERS INTENT**
  - **MESSAGE CONTENT INTENT**

## 2) Installation locale

```bash
npm install
cp .env.example .env
```

Configure ensuite `.env` :

```env
DISCORD_TOKEN=...
CLIENT_ID=...
GUILD_ID=...
ALERT_CHANNEL_ID=
```

## 3) Déployer les slash commands

```bash
node deploy-commands.js
```

## 4) Lancer le bot

```bash
node index.js
```

---

## ✅ Le garder actif 24h/24 sans coupure (recommandé)

### Option A — PM2 (fortement recommandé)

PM2 relance automatiquement le bot en cas de crash et au reboot serveur.

### Installation PM2

```bash
npm install -g pm2
```

### Démarrer le bot avec PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

Après `pm2 startup`, copie/colle la commande affichée par PM2 (avec sudo) pour activer l’auto-start au boot.

### Commandes utiles PM2

```bash
pm2 status
pm2 logs sonix-v1
pm2 restart sonix-v1
pm2 stop sonix-v1
```

---

## 5) Hébergement conseillé pour le 24/7

- VPS Linux (Ubuntu) : solution la plus stable et flexible
- Éviter les hébergeurs “sleep mode” gratuits pour un bot toujours actif
- Ajouter un pare-feu minimal + mises à jour système régulières

---

## 6) Bonnes pratiques production

- Ne jamais committer `.env`
- Limiter les permissions du bot au strict nécessaire
- Vérifier les permissions de modération (Manage Messages / Moderate Members)
- Surveiller les logs PM2 quotidiennement

