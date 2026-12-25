# The private relay

Carries the sealed messages between the Port clock, the Devices and the Chairman's device. It replaced ntfy.sh, which stopped accepting messages from web pages on 16 December 2026.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Llewfran/Industry-and-Espionage/tree/main/relay)

After it is deployed, its address (`https://brasshaven-relay.<your-name>.workers.dev`) goes into `RELAY` in `shared/link.js`.

- Only pages on `ALLOWED_ORIGINS` (in `wrangler.jsonc`) may use it.
- Messages are encrypted before they are sent, are kept for 15 minutes for late joiners, then deleted.
