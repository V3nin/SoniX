const { handleRaidDetection } = require('../systems/antiraidAI');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    await handleRaidDetection(member);
  }
};
