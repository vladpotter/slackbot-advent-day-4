import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.message("hi", async ({ message, say }) => {
    await say('Hello!')
});

app.message("muffin", async ({ message, say }) => {
    await say('Where??? Where is the muffin??? :muffin: :muffin: :muffin:')
});

app.command('/vladbotter', async ({ command, ack, respond }) => {
    await ack();
    await respond(`what can I do to help?`);
    await respond(`Oh wait I can't do anything :noooovanish:`);
});

(async () => {
app.event("member_joined_channel", async ({ event, say }) => {
    if(event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome! :druski-dance-2: :yayayayayay: <@${event.user}>`)
    }    

});

await app.start(process.env.PORT || 3000);

app.logger.info('your slack bot is running!');
})();