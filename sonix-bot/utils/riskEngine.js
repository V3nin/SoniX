const DAY_MS = 24 * 60 * 60 * 1000;

async function analyzeUserRisk(member) {
  const flags = [];
  let riskScore = 0;

  const accountAgeDays = Math.floor((Date.now() - member.user.createdTimestamp) / DAY_MS);

  if (member.user.bot) {
    riskScore += 35;
    flags.push('Bot account');
  }

  if (accountAgeDays < 7) {
    riskScore += 40;
    flags.push('Very new account (<7 days)');
  } else if (accountAgeDays < 30) {
    riskScore += 20;
    flags.push('New account (<30 days)');
  }

  if (!member.user.avatar) {
    riskScore += 10;
    flags.push('No custom avatar');
  }

  const suspiciousName = /(free|nitro|airdrop|gift|support|admin)/i.test(member.user.username);
  if (suspiciousName) {
    riskScore += 20;
    flags.push('Suspicious username keywords');
  }

  if (member.communicationDisabledUntilTimestamp && member.communicationDisabledUntilTimestamp > Date.now()) {
    riskScore += 15;
    flags.push('Currently timed out');
  }

  riskScore = Math.max(0, Math.min(100, riskScore));

  let riskLevel = 'LOW';
  if (riskScore >= 70) riskLevel = 'HIGH';
  else if (riskScore >= 40) riskLevel = 'MEDIUM';

  return {
    riskScore,
    riskLevel,
    flags,
    accountAgeDays
  };
}

module.exports = { analyzeUserRisk };
