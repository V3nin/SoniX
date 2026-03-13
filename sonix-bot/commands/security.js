const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { calculateSecurityScore } = require('../utils/securityChecks');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('security')
    .setDescription('Run a server security score analysis.'),

  async execute(interaction) {
    if (!interaction.inGuild()) {
      return interaction.reply({ content: 'This command can only be used in a server.', ephemeral: true });
    }

    await interaction.reply({ content: '🔍 Scanning server security posture...' });

    const result = await calculateSecurityScore(interaction.guild);

    const embed = new EmbedBuilder()
      .setColor(0x00b894)
      .setTitle('SoniX V1 Security Score')
      .setDescription('Security scan complete.')
      .addFields(
        { name: 'Score', value: `${result.score}/100`, inline: true },
        { name: 'Grade', value: result.grade, inline: true },
        { name: 'Progress', value: result.progress }
      )
      .setTimestamp();

    await interaction.editReply({ content: '', embeds: [embed] });
  }
};
