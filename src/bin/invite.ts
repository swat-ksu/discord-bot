import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";

import { getEnv } from "../env.ts";

const SERVER_CHANNEL_GENERAL = "1544847685822054531"
const SERVER_ROLE_SWAT_MEMBER = "1557859624693268530"

const env = getEnv();

const client = new Client({
  intents: [
    GatewayIntentBits.GuildInvites,
  ],
});

await client.login(env.DISCORD_TOKEN)

const guild = await client.guilds.fetch(env.DISCORD_GUILD);

const invite = await guild.invites.create(SERVER_CHANNEL_GENERAL, {
  maxAge: 0,
  maxUses: 0,
  roles: [SERVER_ROLE_SWAT_MEMBER],
})

console.log(`Invite created: ${invite.url}`)

await client.destroy();
