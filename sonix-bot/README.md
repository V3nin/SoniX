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



## 7) Déploiement Railway (24/7)

> Je ne peux pas me connecter à ton compte Railway depuis cet environnement, mais le projet est maintenant prêt au déploiement Railway (`railway.json` + `nixpacks.toml`).

### Étapes

1. Push ce repo sur GitHub.
2. Sur Railway: **New Project** → **Deploy from GitHub repo**.
3. Sélectionne le dossier/projet `sonix-bot` (ou configure le service sur ce dossier).
4. Dans **Variables**, ajoute:
   - `DISCORD_TOKEN`
   - `CLIENT_ID`
   - `GUILD_ID`
   - `ALERT_CHANNEL_ID` (optionnel)
5. Dans l’onglet **Deploy**, vérifie que la commande de lancement est `node index.js`.
6. Lance un redeploy.

### Déployer les slash commands sur Railway

Tu peux exécuter une fois dans un shell Railway (ou localement):

```bash
node deploy-commands.js
```

Ensuite le bot restera actif en continu tant que ton environnement Railway reste en ligne.


## 8) Déploiement VPS Ubuntu (méthode la plus fiable)

Oui, tu peux totalement l’héberger sur ton VPS, et c’est souvent le plus stable.

### A. Installer Node.js 20 + Git

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

### B. Cloner et installer le bot

```bash
git clone <TON_REPO_GITHUB>.git
cd <TON_REPO_GITHUB>/sonix-bot
npm ci
cp .env.example .env
nano .env
```

Renseigne dans `.env` :
- `DISCORD_TOKEN`
- `CLIENT_ID`
- `GUILD_ID`
- `ALERT_CHANNEL_ID` (optionnel)

### C. Déployer les commandes slash (une seule fois)

```bash
node deploy-commands.js
```

### D. Créer un service systemd (auto-start au reboot)

Crée le fichier :

```bash
sudo nano /etc/systemd/system/sonix.service
```

Contenu :

```ini
[Unit]
Description=SoniX V1 Discord Security Bot
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/root/<TON_REPO_GITHUB>/sonix-bot
ExecStart=/usr/bin/node index.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Active et démarre :

```bash
sudo systemctl daemon-reload
sudo systemctl enable sonix
sudo systemctl start sonix
sudo systemctl status sonix
```

Logs en direct :

```bash
journalctl -u sonix -f
```

### E. Mise à jour du bot sans coupure longue

```bash
cd /root/<TON_REPO_GITHUB>/sonix-bot
git pull
npm ci
sudo systemctl restart sonix
```

## 9) Si “ça marche pas” : checklist rapide

1. Vérifie que le service tourne : `sudo systemctl status sonix`
2. Vérifie les logs : `journalctl -u sonix -n 100 --no-pager`
3. Vérifie que les intents Discord sont bien activés (Members + Message Content)
4. Vérifie les variables `.env` (token/client/guild)
5. Redéploie les commandes : `node deploy-commands.js`

## 10) Erreur "Failed to fetch" (très fréquent)

Si `node deploy-commands.js` affiche `Failed to fetch`, voici le correctif rapide :

1. **Tester internet du VPS**
```bash
curl -I https://discord.com/api/v10
```
2. **Tester DNS**
```bash
getent hosts discord.com
```
3. **Vérifier les variables**
```bash
cat .env
```
Doit contenir au minimum: `DISCORD_TOKEN`, `CLIENT_ID`, `GUILD_ID`.

4. **Vérifier que le bot est bien dans le serveur cible** (`GUILD_ID`).

5. **Relancer**
```bash
node deploy-commands.js
```

Le script affiche maintenant des diagnostics détaillés (401/403/404/réseau/DNS) pour trouver la cause exacte.
