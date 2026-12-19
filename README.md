# meow boi 🐱

**meow boi** is a custom cat-themed Slack bot built for Hack Club that welcomes new members to my personal channel, reacts to messages, and responds to interactive slash commands.

## Demo

Try out **meow boi** live in my Hack Club Slack channel:
* **Channel Link:** [#hack-meow](https://hackclub.enterprise.slack.com/archives/C0CTXHU0Q59)

## What It Does

* **Channel Welcomer (`member_joined_channel`):** Automatically greets new members when they join `#hack-meow` with a custom welcome message (`Welcomeow 🐱 @user! Can't wait to meowt 🐈 you!!`).
* **Automatic Emoji Reactions (`reactions.add`):** Immediately reacts to its own welcome messages with a `:cat:` (`🐱`) emoji.
* **Keyword Listener (`app.message`):** Listens for messages containing `"meow"` (case-insensitively) and replies back (`Aw meow to you too, @user! 🐾`).
* **Interactive Slash Command (`/meowboi`):** Translates any text you type after `/meowboi` into a cat themed response (or gives a purr prompt if left blank).

## Tech Stack & Tools Used

* **Language:** TypeScript & Node.js
* **Framework:** [Slack Bolt for JavaScript (`@slack/bolt`)](https://slack.dev)
* **Slack APIs & Scopes:** Events API (`member_joined_channel`, `message.channels`), Web API (`reactions.add`), Slash Commands, and Interactivity
* **Environment Management:** `dotenv`
* **Hosting & Reverse Proxy:** Hosted 24/7 on [Hack Club Nest](https://hackclub.app) using Caddy and `tmux`
