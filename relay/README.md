# The private relay

Carries the sealed messages between the Port clock, the Devices and the Chairman's device. It replaced ntfy.sh, which stopped accepting messages from web pages on 16 December 2026.

Cloudflare (Worker `industry-and-espionage`) is connected to this repository and deploys the relay on every push to `main`, using `wrangler.jsonc` in the top folder.

Its address (`https://industry-and-espionage.<your-name>.workers.dev`) goes into `RELAY` in `shared/link.js`.

- Only pages on `ALLOWED_ORIGINS` (in `wrangler.jsonc`) may use it.
- Messages are encrypted before they are sent, are kept for 15 minutes for late joiners, then deleted.
