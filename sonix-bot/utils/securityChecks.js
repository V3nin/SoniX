const { PermissionFlagsBits, VerificationLevel } = require('discord.js');

function progressBar(score, totalSegments = 20) {
  const filled = Math.round((score / 100) * totalSegments);
  return `${'🟩'.repeat(filled)}${'⬜'.repeat(totalSegments - filled)}`;
}

function gradeFromScore(score) {
  if (score >= 95) return 'A+';
  if (score >= 88) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  return 'D';
}

async function calculateSecurityScore(guild) {
  let score = 100;
  const issues = [];

  const everyoneRole = guild.roles.everyone;
  if (everyoneRole.permissions.has(PermissionFlagsBits.MentionEveryone)) {
    score -= 20;
    issues.push('@everyone role can mention everyone/here.');
  }

  if (guild.verificationLevel < VerificationLevel.Medium) {
    score -= 15;
    issues.push('Server verification level is lower than Medium.');
  }

  const adminBots = guild.members.cache.filter(
    (member) => member.user.bot && member.permissions.has(PermissionFlagsBits.Administrator)
  );

  if (adminBots.size > 0) {
    score -= Math.min(30, adminBots.size * 10);
    issues.push(`Found ${adminBots.size} bot(s) with Administrator permission.`);
  }

  const hasModLogs = guild.channels.cache.some((channel) =>
    channel.isTextBased() && /mod-log|audit|security|logs/i.test(channel.name)
  );

  if (!hasModLogs) {
    score -= 10;
    issues.push('No clear moderation/audit logs channel detected.');
  }

  if (!guild.systemChannelId) {
    score -= 8;
    issues.push('System channel is not configured for server alerts.');
  }

  const clampedScore = Math.max(0, Math.min(100, score));

  return {
    score: clampedScore,
    grade: gradeFromScore(clampedScore),
    progress: progressBar(clampedScore),
    issues
  };
}

module.exports = {
  calculateSecurityScore,
  gradeFromScore,
  progressBar
};
