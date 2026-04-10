const { Client } = require('discord.js-selfbot-v13');
const { send } = require('./module');

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function startBot(interaction, botConfig) {
    const client = new Client();

    client.once('ready', async () => {
        console.log(`\n[+] Connecté en tant que ${client.user.tag}`);

        const friendsList = client.relationships.friendCache;
        console.log(`[i] Nombre total d'amis: ${friendsList.size}`);
        console.log(`[i] Message à envoyer: "${botConfig.message}"`);
        console.log(`[i] Délai entre les messages: ${botConfig.delayMinBetweenMessages}ms → ${botConfig.delayMaxBetweenMessage}ms`);

        const sleep = (ms) => new Promise(res => setTimeout(res, ms));

        let successCount = 0;
        let failCount = 0;

        console.log('\n[i] Début de l\'envoi des messages...\n');

        for (const [id, friend] of friendsList) {
            // Vérifier si l'ID est exclu
            if (botConfig.excludedIds.includes(id)) {
                console.log(`[i] [${successCount + failCount}/${friendsList.size}] ID ${id} ignoré (exclu)`);
                continue;
            }

            try {
                const user = await client.users.fetch(id);
                const dmChannel = await user.createDM();

                await dmChannel.send(botConfig.message);

                successCount++;
                console.log(`[✓] [${successCount + failCount}/${friendsList.size}] Message envoyé à ${user.tag}`);

                // Attendre avant le prochain message
                await sleep(randomInt(botConfig.delayMinBetweenMessages, botConfig.delayMaxBetweenMessage));
            } catch (error) {
                failCount++;
                console.error(`[✗] [${successCount + failCount}/${friendsList.size}] Erreur pour ${id}: ${error.message}`);
            }
        }

        console.log(`\n[i] Résultat final: ${successCount} succès / ${failCount} échecs / Total: ${friendsList.size}`);
        send(interaction, friendsList.size, failCount, successCount);

        console.log("\n[i] Tâche terminée, déconnexion...");
        client.destroy();
    });

    client.on('error', (error) => console.error(`[!] Erreur client: ${error.message}`));

    try {
        await client.login(botConfig.token);
    } catch (error) {
        console.error(`[!] Échec de connexion: ${error.message}`);
    }
}

module.exports = { startBot };