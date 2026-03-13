const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Check SoniX V1 operational status.'),

  async execute(interaction) {
    const ping = Math.round(interaction.client.ws.ping);

    const embed = new EmbedBuilder()
      .setColor(0x3498db)
      .setTitle('SoniX V1 Status')
      .addFields(
        { name: 'Bot Status', value: '🟢 Online', inline: true },
        { name: 'Servers', value: `${interaction.client.guilds.cache.size}`, inline: true },
        { name: 'Ping', value: `${ping}ms`, inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
