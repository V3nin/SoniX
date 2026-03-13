require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const dns = require('node:dns').promises;
const { REST, Routes } = require('discord.js');

const commandFiles = fs
  .readdirSync(path.join(__dirname, 'commands'))
  .filter((file) => file.endsWith('.js'));

const commands = commandFiles.map((file) => {
  const command = require(path.join(__dirname, 'commands', file));
  return command.data.toJSON();
});

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;

if (!DISCORD_TOKEN || !CLIENT_ID || !GUILD_ID) {
  console.error('Missing DISCORD_TOKEN, CLIENT_ID, or GUILD_ID in environment.');
  process.exit(1);
}

async function checkDiscordApiReachability() {
  try {
    await dns.lookup('discord.com');
    return true;
  } catch (error) {
    console.error('DNS lookup failed for discord.com. Check VPS DNS/network settings.');
    console.error('Details:', error.message);
    return false;
  }
}

function printActionableHints(error) {
  const msg = String(error?.message || '').toLowerCase();

  if (msg.includes('failed to fetch') || msg.includes('fetch failed') || msg.includes('econnreset')) {
    console.error('\nPossible causes for "Failed to fetch":');
    console.error('- Outbound network blocked on your host/VPS/firewall.');
    console.error('- DNS resolution issue for discord.com.');
    console.error('- Temporary Discord API/network outage.');
    console.error('- Proxy misconfiguration in environment variables.');
  }

  if (msg.includes('401') || msg.includes('unauthorized')) {
    console.error('\nYour DISCORD_TOKEN seems invalid or revoked. Regenerate the bot token.');
  }

  if (msg.includes('403') || msg.includes('missing access')) {
    console.error('\nAccess denied: verify CLIENT_ID/GUILD_ID and that the bot is in the target server.');
  }

  if (msg.includes('404')) {
    console.error('\nResource not found: verify CLIENT_ID and GUILD_ID values.');
  }
}

async function deployCommands() {
  const rest = new REST({ version: '10' }).setToken(DISCORD_TOKEN);

  try {
    console.log(`Started refreshing ${commands.length} application (/) commands...`);

    await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), {
      body: commands
    });

    console.log('Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error('Failed to deploy commands.');
    console.error('Error name:', error?.name || 'UnknownError');
    console.error('Error message:', error?.message || 'No message');
    if (error?.code) console.error('Error code:', error.code);
    if (error?.status) console.error('HTTP status:', error.status);
    if (error?.rawError) console.error('Discord raw error:', JSON.stringify(error.rawError, null, 2));

    printActionableHints(error);
    process.exit(1);
  }
}

(async () => {
  const reachable = await checkDiscordApiReachability();
  if (!reachable) process.exit(1);

  await deployCommands();
})();
