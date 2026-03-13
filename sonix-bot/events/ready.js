module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`✅ SoniX V1 online as ${client.user.tag}`);
  }
};
