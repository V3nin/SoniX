const config = require('../config/config');

function containsSuspiciousLink(content) {
  const normalized = content.toLowerCase();
  return config.scamDetection.blockedPatterns.some((pattern) => normalized.includes(pattern));
}

async function handleScamDetection(message) {
  if (!message.guild || message.author.bot) return;
  if (!containsSuspiciousLink(message.content)) return;

  await message.delete().catch(() => null);
  await message.channel
    .send({
      content: `⚠️ ${message.author}, your message was removed because it appears to contain suspicious scam-related links or keywords.`
    })
    .then((msg) => setTimeout(() => msg.delete().catch(() => null), 7000))
    .catch(() => null);
}

module.exports = { handleScamDetection, containsSuspiciousLink };
