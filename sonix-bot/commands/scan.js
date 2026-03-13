const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { analyzeUserRisk } = require('../utils/riskEngine');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('scan')
    .setDescription('Scan a user for risk indicators.')
    .addUserOption((option) =>
      option.setName('user').setDescription('User to scan').setRequired(true)
    ),

  async execute(interaction) {
    if (!interaction.inGuild()) {
      return interaction.reply({ content: 'This command can only be used in a server.', ephemeral: true });
    }

    const targetUser = interaction.options.getUser('user', true);
    await interaction.reply({ content: `🔎 Scanning ${targetUser.tag}...` });

    const member = await interaction.guild.members.fetch(targetUser.id).catch(() => null);
    if (!member) {
      return interaction.editReply({ content: 'Unable to fetch that member in this server.' });
    }

    const result = await analyzeUserRisk(member);

    const flags = result.flags.length ? result.flags.map((flag) => `• ${flag}`).join('\n') : 'No immediate flags.';

    const embed = new EmbedBuilder()
      .setColor(result.riskLevel === 'HIGH' ? 0xe74c3c : result.riskLevel === 'MEDIUM' ? 0xf1c40f : 0x2ecc71)
      .setTitle('SoniX V1 User Risk Scan')
      .setThumbnail(targetUser.displayAvatarURL())
      .addFields(
        { name: 'User', value: `${targetUser.tag} (${targetUser.id})` },
        { name: 'Risk Score', value: `${result.riskScore}/100`, inline: true },
        { name: 'Risk Level', value: result.riskLevel, inline: true },
        { name: 'Account Age', value: `${result.accountAgeDays} day(s)`, inline: true },
        { name: 'Flags', value: flags }
      )
      .setTimestamp();

    await interaction.editReply({ content: '', embeds: [embed] });
  }
};
