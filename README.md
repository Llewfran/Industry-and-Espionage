# Industry & Espionage

A steampunk social-deduction and negotiation game for up to 10 Industrialists and a Chairman, set in the city of Brasshaven.

## The apps

| Piece | Device | Status |
|---|---|---|
| **Year Clock** (`app/index.html`) | Chamber Device in the Negotiation Chamber | Rev 2.4 (see [CHANGELOG](CHANGELOG.md)) |
| **Joining** (`join/`) | Players' phones | Rev 0.4 · live |
| **Chairman's device** (`chair/`) | Chairman's phone or Chamber Device | Rev 0.3 (the Call, Clock, Pacts, the Great Reveal, Rulings) |
| Industrialist handhelds | Players' phones | Planned |

### Joining (phones)

Set up and seal the Year Clock before the game begins. Then, **before the Welcome**:

1. The locked "Year One awaits" screen shows tonight's QR code (tap it to fill the screen).
2. Each Initiate scans it with their phone's **camera app**: the gates open with a fanfare.
3. They scan the QR code on their **Order Pass** with the camera app. The phone goes straight through the Iron Gate and flies over the Port; the roof of their Warehouse reveals their number. That number is their first secret, kept until it is called.
4. The Chamber Device shows only how many Initiates have reported, never who holds which number. Year One's order is drawn at random when the Chairman opens it.
5. A Pass can be scanned again until the Chairman opens the year; then the Passes are sealed (the Chairman can unseal them in Chairman's controls → *Join screen*).

Pass codes: `join/passes.html` (print, cut out, stick on each Pass, trim off the matching number). The codes carry a hidden token, not the number. Phones: **Scan your Order Pass** reads the pass (and the Port clock's code) inside the game on every phone, iPhones included (jsQR, `shared/jsQR.js`, Apache 2.0). At the start of each Call the player's phone plays **the Iron Gate** (`shared/iron-gate.js`, sound `shared/gate-sound.js`). `join/#demo` runs the demo: the invitation, the Order Pass picker, the fly-over to your Warehouse, then every Player Aid (Player Aids button).

**Virtual play** (Game Setup › Gameplay › Virtual, Year Clock 3.43): the Port clock keeps every card with the rules engine `shared/vgame.js`; phones play each Call with `join/virtual.js` (Landsides, Warehouse, Production Line, In-Hand reveal, Note Pad, Insurance swap). Phones join with the Port clock's QR code alone (no Order Pass); the Iron Pacts are made phone to phone after Year Ten and the clock plays the Great Reveal from what it holds. The clickable mock-up it grew from stays at `proto/call/`.

Messages travel through the public relay ntfy.sh (as in Prosperitas Arcana), sealed with AES-GCM using a key that exists only in tonight's QR code. Add `?relay=local` to test the clock and the phone pages in two tabs of one browser with no network.

### Year Clock

A single web page that runs the rhythm of the Decade on the Chamber's Chamber Device:

- **Order of Access**: a new random order is drawn each year, Year One included.
- **Call timer**: adjustable length (default 3:00). At 30 seconds a bell sounds and the next Warehouse number flashes on screen.
- **End of year**: the clock stops and waits. Only the Chairman's 4-digit PIN code opens the next year. A phone remote will replace the PIN code later.
- **The Herald**: chosen by the players and added on the clock (*Add the Herald*, by Warehouse number, in private) while Year One awaits. Before every year, and after Year Ten, the Herald's phone shows a message to read aloud (`join/herald-text.js`), then starts the year, or first the two-minute Silent Procession (before Year Six, after Year Ten). *Reload the Herald* (small, foot of the clock) moves it.
- **Chairman's controls** (gear button, PIN code): pause, +30 seconds, next Call, restart Call, change Call length, end the year, start a new Decade.
- **Herald's controls** (on the Herald's phone): pause, Restart this Call (in virtual play a true do-over: every card back as it was when the Call began), Restart the last Call of a year (for 90 seconds after the year closes, until the next year starts), never the Herald's own Call, and before each year the Call and settling times (every phone is told).
- Keeps the screen awake where the browser allows, and survives a reload.

**Run it on the Chamber Device:** enable GitHub Pages for this repository (Settings → Pages → Deploy from branch → `main`, folder `/root`). Open `https://llewfran.github.io/Industry-and-Espionage/` in Safari (it goes straight to the Year Clock), then Share → **Add to Home Screen** so it opens full screen. Tap any button once so the Chamber Device allows sound, and turn off the side switch's silent mode.

**Updates:** every change gets a revision number, listed in [CHANGELOG.md](CHANGELOG.md). The clock shows its Rev in the bottom-left corner; if the Chamber Device has an older copy cached, the setup screen offers to reload the newer revision.

## Test bench (no phones needed)

Open `https://llewfran.github.io/Industry-and-Espionage/test/` on a computer (Chrome, Edge or Safari). One page holds the Port clock, the Chairman's device and four to ten phones, side by side. They talk to each other inside that browser (no internet relay), and each keeps its own test data apart, so a test never touches a real game saved on the same computer.

1. On the Port clock: choose the Chairman's PIN, set the number of Industrialists, then **Seal the clock**. When the phones have joined, **Add the Herald** on the clock and pick a phone's Warehouse number.
2. Press **Join all phones**: each phone joins with its own Order Pass (phone 1 = Warehouse 1, and so on).
3. Press **Pair** above the Chairman's device and enter the Chairman's PIN there.
4. Play. Each phone has **Join**, **Reload** (as when a phone drops the page while asleep), **Screen off/on**, **Close app/Reopen app**, **Show Pass** (at the Iron Gate, on the Chairman's device) and **Clear** (as if it had never joined). **Herald's card** makes one phone the Herald's. **Reset everything** forgets every test game, phone and Chairman's device in this browser.

Any page can be opened in test mode on its own by adding `?bench=<name>` to its address (`shared/bench.js`).
