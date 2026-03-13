const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { calculateSecurityScore } = require('../utils/securityChecks');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('audit')
    .setDescription('Run a full security audit and list detected issues.'),

  async execute(interaction) {
    if (!interaction.inGuild()) {
      return interaction.reply({ content: 'This command can only be used in a server.', ephemeral: true });
    }

    await interaction.reply({ content: '🛡️ Running full security audit...' });

    const result = await calculateSecurityScore(interaction.guild);

    const issueText = result.issues.length ? result.issues.map((i) => `• ${i}`).join('\n') : 'No major issues detected.';

    const embed = new EmbedBuilder()
      .setColor(result.score < 70 ? 0xe74c3c : 0x2ecc71)
      .setTitle('SoniX V1 Security Audit Report')
      .addFields(
        { name: 'Score', value: `${result.score}/100 (${result.grade})`, inline: true },
        { name: 'Issues', value: issueText }
      )
      .setTimestamp();

    await interaction.editReply({ content: '', embeds: [embed] });
  }
};
