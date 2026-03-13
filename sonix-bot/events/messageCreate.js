const { handleAntiSpam } = require('../systems/antispam');
const { handleScamDetection } = require('../systems/scamdetect');

module.exports = {
  name: 'messageCreate',
  async execute(message) {
    await handleScamDetection(message);
    await handleAntiSpam(message);
  }
};
