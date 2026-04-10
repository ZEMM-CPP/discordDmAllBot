# BOT_DM_ALL_MP

Bot Discord permettant d’envoyer automatiquement un message privé à tous les amis d’un compte Discord.

---

## Fonctionnalités

- Commande `/dm`
- Envoi automatique d’un message à tous les amis
- Délai aléatoire entre chaque envoi
- Possibilité d’exclure certains IDs
- Commande `/help`

---

## Installation

### 1. Cloner le projet
```bash
git clone https://github.com/votre-repo/BOT_DM_ALL_MP.git
```
### 2. Insaller les dependences
```bash
cd BOT_DM_ALL_MP
```
### 3. Configurer le bot
```json
{
  "token": "BOT_TOKEN",
  "clientId": "CLIENT_ID",
  "guildId": "GUILD_ID"
}
```
### 4. Lancer le bot
```bash
node index.js
```
---
## ⚠️ **Attention : ce projet utilise un selfbot, ce qui est interdit par Discord et peut entraîner un bannissement.**