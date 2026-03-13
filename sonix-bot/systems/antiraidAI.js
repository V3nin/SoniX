const config = require('../config/config');

const guildJoinWindows = new Map();

async function handleRaidDetection(member) {
  const guildId = member.guild.id;
  const now = Date.now();
  const { joinThreshold, intervalMs } = config.antiRaid;

  const joins = guildJoinWindows.get(guildId) || [];
  const recentJoins = joins.filter((timestamp) => now - timestamp < intervalMs);
  recentJoins.push(now);
  guildJoinWindows.set(guildId, recentJoins);

  if (recentJoins.length <= joinThreshold) return;

  const alertChannel =
    member.guild.systemChannel ||
    member.guild.channels.cache.get(process.env.ALERT_CHANNEL_ID || '') ||
    null;

  if (alertChannel?.isTextBased()) {
    await alertChannel.send({
      content:
        `🚨 **Raid Alert (AI Detection)**\n` +
        `High join velocity detected: **${recentJoins.length} joins** in the last **${intervalMs / 1000}s**.\n` +
        'Recommended actions: enable verification, lock invites, and monitor new accounts.'
    });
  }

  guildJoinWindows.set(guildId, []);
}

module.exports = { handleRaidDetection };
