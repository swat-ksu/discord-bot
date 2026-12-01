import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";

import { getEnv } from "../env.ts";

const SERVER_CHANNEL = "📄general"
const SERVER_ROLE = "SwAT Member"

const env = getEnv();

const client = new Client({
  intents: [
    GatewayIntentBits.GuildInvites,
  ],
});

await client.login(env.DISCORD_TOKEN)

const guild = await client.guilds.fetch(env.DISCORD_GUILD);

const channels = await guild.channels.fetch()
const roles = await guild.roles.fetch()

const channel = channels.find(c => c?.name == SERVER_CHANNEL)

if (channel == null) {
  throw new Error(`did not find channel ${SERVER_CHANNEL}`)
}

const role = roles.find(r => r.name == SERVER_ROLE) 

if (role == null) {
  throw new Error(`did not find role ${SERVER_ROLE}`)
}

const invite = await guild.invites.create(channel.id, {
  maxAge: 0,
  maxUses: 0,
  roles: [role],
})

console.log(`Invite created: ${invite.url}`)

await client.destroy();
