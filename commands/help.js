const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Affiche l\'aide de la commande config'),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setTitle('📖 Aide - Commande /dm')
            .setDescription('Permet de lancer le dm all d\'un compte')
            .addFields(
                {
                    name: '🔑 token',
                    value: '```Token du compte ```'
                },
                {
                    name: '💬 message',
                    value: '```Message que le bot enverra```'
                },
                {
                    name: '⏱ delay_min',
                    value: '```Délai minimum entre les messages (en secondes)```'
                },
                {
                    name: '⏱ delay_max',
                    value: '```Délai maximum entre les messages (en secondes)```'
                },
                {
                    name: '🚫 excluded_ids',
                    value: '```Liste des IDs à exclure (séparés par des virgules)```'
                }
            )
            .setColor(0x00AE86)
            .setFooter({ text: 'Commande de configuration du bot' });

        await interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};