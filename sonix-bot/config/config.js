module.exports = {
  antiSpam: {
    maxMessages: 5,
    intervalMs: 5000,
    timeoutDurationMs: 60_000,
    purgeWindowMs: 10_000
  },
  antiRaid: {
    joinThreshold: 7,
    intervalMs: 10_000
  },
  scamDetection: {
    blockedPatterns: [
      'discord-gift',
      'steamgift',
      'nitro-free',
      '.ru',
      'airdrop'
    ]
  }
};
