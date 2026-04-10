const {EmbedBuilder} = require('discord.js')
const {Client} = require('discord.js-selfbot-v13')

async function send(interaction, total, fail, success) {
    const results = new EmbedBuilder().setTitle('Resultats').setDescription(`
                    FAIL : ${fail}
                    SUCCESS : ${success}
                    TOTAL : ${total}
                    `)
    await interaction.followUp({
                embeds: [results]
            });

    
}

async function getRelationShipSize(token) {
    const cli = new Client();

    // Se connecter et attendre que le client soit prêt
    await cli.login(token);
    // Maintenant le cache des amis est chargé
    const finalSize = cli.relationships.friendCache.size;
    console.log(`Nombre d'amis : ${finalSize}`);

    // Déconnecter le client si tu veux
    cli.destroy();

    return finalSize;
}
module.exports = {send, getRelationShipSize}