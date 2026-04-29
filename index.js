const { Client, GatewayIntentBits, Events, EmbedBuilder } = require('discord.js');

const WEBHOOK_URL = process.env.WEBHOOK;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.once(Events.ClientReady, () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
  const member = newState.member;
  const channel = newState.channel;

  if (member.user.bot) return;

  if (!oldState.channel && channel) {
    await sendWebhook(member, channel, 'join');
  } else if (oldState.channel && !channel) {
    await sendWebhook(member, oldState.channel, 'leave');
  } else if (oldState.channel && channel && oldState.channelId !== newState.channelId) {
    await sendWebhook(member, oldState.channel, 'move_from');
    await sendWebhook(member, channel, 'move_to');
  }
});

async function sendWebhook(member, channel, action) {
  const actionText = {
    join: 'เข้าห้อง',
    leave: 'ออกห้อง',
    move_from: 'ย้ายออกจากห้อง',
    move_to: 'ย้ายเข้าห้อง',
  };

  const embed = new EmbedBuilder()
    .setColor(action === 'join' || action === 'move_to' ? 0x00ff00 : 0xff0000)
    .setAuthor({
      name: member.user.username,
      iconURL: member.user.displayAvatarURL(),
    })
    .setDescription(
      `**${actionText[action]}**\n` +
      `📢 **ห้อง:** ${channel.name}\n` +
      `🏠 **Server:** ${channel.guild.name}`
    )
    .setTimestamp();

  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        embeds: [embed.toJSON()],
      }),
    });
  } catch (err) {
    console.error('Webhook error:', err);
  }
}

client.login(process.env.DISCORD_TOKEN);
