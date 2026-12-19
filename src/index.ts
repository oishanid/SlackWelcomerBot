import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({event, say, client}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const result = await say(`Welcomeow 🐱 <@${event.user}>! Can't wait to meowt 🐈 you!!`)

            // Add a reaction to the bot's message
            if (result.ts) {
                await client.reactions.add({
                    channel: event.channel,
                    name: "cat",
                    timestamp: result.ts,
                });
            }
        }
    });

    // Message listener for "meow"
    app.message(/meow/i, async ({ message, say }) => {
        // If statement so it only responds to regular user messages
        // Ignores edits, deletes, and bot loops
        if (
            message.subtype === undefined ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            if (message.channel === process.env.CHANNEL_ID) {
                await say(`Aw meow to you too, <@${message.user}>! 🐾`);
            }
        }
    })

    // Slash command
    app.command("/meowboi", async ({ command, ack, respond }) => {
        await ack();

        const userText = command.text.trim();
        if (userText) {
            await respond(`🐱 *${command.user_name}* says: "${userText}" - *Meow!*`);
        } else {
            await respond(`Mreowwww... 🐾 Type something after the command, like \`/meow I want food\``);
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
