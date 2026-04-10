const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { Client } = require('discord.js-selfbot-v13');
const { getRelationShipSize } = require('../module');
const fs = require('fs');
const path = require('path');
const { startBot } = require('../dm_all');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('dm')
        .setDescription('Configure le fichier JSON')
        .addStringOption(option =>
            option.setName('token')
                .setDescription('Token du bot')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('message')
                .setDescription('Message à envoyer')
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName('delay_min')
                .setDescription('Délai minimum entre messages (ms)')
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName('delay_max')
                .setDescription('Délai maximum entre messages (ms)')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('excluded_ids')
                .setDescription('IDs à exclure (séparés par des virgules)')
                .setRequired(false)),

    async execute(interaction) {
        try {
            // Récupère les options
            const token = interaction.options.getString('token');
            const message = interaction.options.getString('message');
            const delayMin = interaction.options.getInteger('delay_min');
            const delayMax = interaction.options.getInteger('delay_max');
            
            const excludedIdsRaw = interaction.options.getString('excluded_ids');
            const excludedIds = excludedIdsRaw
                ? excludedIdsRaw.split(',').map(id => id.trim())
                : [];

            // Enregistre la config
            const configPath = path.join(__dirname, '../config.json');
            const newConfig = {
                token,
                message,
                delayMinBetweenMessages: delayMin,
                delayMaxBetweenMessage: delayMax,
                excludedIds
            };
            fs.writeFileSync(configPath, JSON.stringify(newConfig, null, 4));

            // On indique à Discord qu'on va répondre plus tard
            await interaction.deferReply();

            // Récupère le nombre d'amis
            const rss = await getRelationShipSize(token);

            // Crée l'embed avec le temps estimé
            const start = new EmbedBuilder()
                .setTitle('Lancement du DM All')
                .setDescription(`
FRIENDS : ${rss}
TEMPS ESTIME : ${((((((delayMax - delayMin) / 2) + delayMin)) / 1000) / 60) * rss} min
                `);

            // Envoie l'embed après deferReply
            await interaction.editReply({ embeds: [start] });

            // Lance le DM All
            startBot(interaction, newConfig);

        } catch (err) {
            console.error(err);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply("❌ Erreur lors de l'enregistrement ou du calcul.");
            } else {
                await interaction.reply({
                    content: "❌ Erreur lors de l'enregistrement ou du calcul.",
                    ephemeral: true
                });
            }
        }
    }
};