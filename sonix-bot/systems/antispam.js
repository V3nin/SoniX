const { PermissionsBitField } = require('discord.js');
const config = require('../config/config');

const messageBuckets = new Map();

async function handleAntiSpam(message) {
  if (!message.guild || message.author.bot) return;

  const now = Date.now();
  const userId = message.author.id;
  const { maxMessages, intervalMs, timeoutDurationMs, purgeWindowMs } = config.antiSpam;

  const entries = messageBuckets.get(userId) || [];
  const recent = entries.filter((timestamp) => now - timestamp < intervalMs);
  recent.push(now);
  messageBuckets.set(userId, recent);

  if (recent.length < maxMessages) return;

  const me = message.guild.members.me;
  if (!me) return;

  if (me.permissions.has(PermissionsBitField.Flags.ManageMessages)) {
    const fetched = await message.channel.messages.fetch({ limit: 50 });
    const spamMessages = fetched.filter(
      (msg) => msg.author.id === userId && now - msg.createdTimestamp <= purgeWindowMs
    );
    await message.channel.bulkDelete(spamMessages, true).catch(() => null);
  }

  const member = await message.guild.members.fetch(userId).catch(() => null);
  if (
    member &&
    me.permissions.has(PermissionsBitField.Flags.ModerateMembers) &&
    member.moderatable
  ) {
    await member.timeout(timeoutDurationMs, 'SoniX anti-spam triggered').catch(() => null);
  }

  await message.channel
    .send({
      content: `⚠️ ${message.author}, spam detected. Recent messages removed and timeout applied.`
    })
    .then((msg) => setTimeout(() => msg.delete().catch(() => null), 5000))
    .catch(() => null);

  messageBuckets.delete(userId);
}

module.exports = { handleAntiSpam };
