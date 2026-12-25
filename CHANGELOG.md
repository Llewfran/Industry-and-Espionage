# Changelog

Every update to the apps gets a revision number. The Year Clock shows its revision on every screen (bottom left), on the setup card and in the Chairman's controls.

**To release an update:** raise `REV` and `REV_DATE` near the top of the script in `app/index.html`, update the `?rev=` number in the root `index.html`, and add an entry here. A Chamber Device running an older revision will offer "Rev x.y is ready · reload" on its setup screen.














## Clock 3.87 (25 Dec 2026)
- **The Clock opens on Game Setup** unless guests have already signed in tonight, so the host can set up the screen, sound and game first. A game left waiting from an earlier evening starts afresh.
- **Game Setup** button on the waiting screen, until the game starts: go back, change or test anything, and return with the same joining code and everyone still signed in (physical and virtual swapped: a new code).
- Listen & test and the Connection check are now at the top of Game Setup. On the way back, tonight's Industry cards stay hidden behind the Chairman's PIN.

## Clock 3.86 (25 Dec 2026)
- **The Herald speaks:** one button on the Clock's waiting screen and on the Great Reveal screen, for anyone, with no PIN. It holds only the announcement for that moment (before Year One: the Legend, then the Welcome) and turns into *Stop the Herald* while it plays. The Herald's Device can still play them too.
- Without a Herald's Device, **Start the Silent Procession** appears on the Great Reveal screen.

## Clock 3.85 · Devices 1.07 (25 Dec 2026)
- **Start the evening before everyone has arrived.** The Herald can be chosen, and read the Legend and the Welcome, while others are still joining; the joining code stays up. Year One (virtual: the Challenge) waits until as many Devices have signed in as there are players.
- **Players tonight − / +** on the waiting screen changes the number until the game starts. Virtual: at once, and *Remove a Device* (with *Which one?*). Physical: behind the Chairman's PIN, with what to deal; a Device whose Order Pass has left the game asks for another; the Chairman's device clears the setup ticks that no longer hold.
- **Chairman: start without the missing Devices** (physical, PIN). With no Herald's Device at all, the Chairman can start every year, and the Procession, from the same place.
- An old tap of the Herald's, replayed by the relay after the Clock reloads, can no longer start anything.
- **Listen & test** (was Test the bells): every Herald recording, physical or virtual, with pause, a slider, the time and the file name; the Decade in Review and the Formal Register with a sample Decade, together or apart; the short calls and the bells.
- The waiting screen fits a 720p TV.

## Clock 3.84 · Devices 1.06 (25 Dec 2026)
- The relay is live on Cloudflare and its address is in the game: Devices can join again.

## Clock 3.83 · Devices 1.05 (25 Dec 2026)
- Our own relay (`relay/`, a Cloudflare Worker) replaces ntfy.sh, which stopped accepting messages from web pages on 16 Dec 2026, with or without a token. Its address goes into `RELAY` in `shared/link.js`; until then the setup screen says the relay is not set up yet.
- No relay token any more: the field is gone from the setup screen and nothing extra travels in the QR codes.
- Setup screen: **Connection · Check** sends a real message and waits for it to come back. The red warning now clears only when a message is accepted, not when the relay merely answers.
- The link is one WebSocket with a heartbeat: a Device that drops off reconnects by itself and receives exactly what it missed (kept 15 minutes).

## Clock 3.82 (20 Dec 2026)
- The Chairman's Controls (and every other panel on the Clock) now scroll when taller than the screen, so every button and Close can be reached on a TV or small screen. The preview button label is shorter.

## Clock 3.81 · Devices 1.04 (20 Dec 2026)
- The relay link is sturdier: a message now gets five tries over about 12 s (each given 8 s) before any warning.
- The red relay warning now says what went wrong and when (no connection, no answer, or the relay's reply code), checks the relay every 15 s and clears itself as soon as it answers. Tapping it checks at once; it also re-checks when the browser comes back online.

## Clock 3.80 (20 Dec 2026)
- The Register's score rolls start 5 s later (at 5.5 s), after the quiet opening of Behold your Master; the time to 53 s is still shared equally and the winner still lands at 53 s.

## Clock 3.79 (20 Dec 2026)
- The Register is paced to the full music: the 53 s before the winner is locked in are shared equally between the names (53 ÷ the number of names each), in a random order, with the Torch's name always rolled last so its score lands at 53 s, 3 s before the music ends.

## Clock 3.78 (20 Dec 2026)
- Chairman's Controls: Preview the finale. Plays the Decade in Review and the Formal Register with a sample 8-player Decade (app/preview-finale.json) at real speed with the real music, then returns to the Clock. An End the preview button stops it at any time. Nothing is sent to the Devices or saved.

## Clock 3.77 (20 Dec 2026)
- The Register: the winner's name and the Brass Torch are now locked in exactly 3 s before Behold your Master ends (53.0 s), taken from the music's own length; the thank-you line follows 1.5 s later. The Decade in Review already runs to the full 1:45 of Review The Lines.

## Devices 1.03 (20 Dec 2026)
- The Iron Gate is redrawn: riveted iron gate leaves with brass-studded straps, an engraved brass lock with turning gears, a gear-bowed brass key that turns twice, a heavy steel bolt that is drawn back as light shows at the seam, then the gates swing inward onto the harbour at dusk with steam, warm light and a push through. Same timing and sounds as before; fits portrait and landscape.

## Devices 1.02 · 20 Dec 2026: the In-Hand reveal

- Every In-Hand card reveal plays the same music: the opening of *Da Vinci* (6.5 s), ending as the card settles face up. One sound for every card, so no one in or near the Port can hear whether it was a Force Majeure, Boom Time or a Resource.

## Devices 1.01 · 20 Dec 2026: turning the sound back on

- A Device that holds a Warehouse never returns to the start screen, so a silenced Device now shows a small **Sound is off · turn on** button at the top of its watch screen. It appears only while the sound is off.

## Devices 1.00 · 20 Dec 2026: Sound off

- Sound is on by default. The start screen's **Sound off** button (in place of "Sound on, if you dare") silences everything on that Device: the recordings, the fly-over film and any sound made in code. Vibration stays. The Device remembers the choice; the same button then reads **Sound on**.
- The invitation credits "a Francoise Edwards Game" (Devices 0.99).

## Devices 0.98 · 20 Dec 2026: the invitation at dusk

- The Device's start screen is now the harbour of Brasshaven at sunset (the fly-over film's first frame, `shared/dusk.jpg`, drifting slowly) with a parchment invitation in a brass frame, sealed in red wax: "Industry & Espionage · a Francoise Edwards Game · You are invited to the Twelfth Decade. The Brass Torch awaits its Master." Enter the Port lifts the invitation away to the Dramatic horn and shows "Welcome to Brasshaven" over the darkened harbour. The wooden doors, medallion and gears are gone.

## Year Clock 3.76 · Devices 0.97 · 20 Dec 2026: the card sound

- **A card moves: Slide and click** (0.45 s, cut from Bolt slide B). On the Devices it plays when a card is shipped, dispatched or laid in the Production Line (replacing the machine clank). In the Decade in Review it plays as cards appear: the starting Warehouses, each year's Production Lines and the cards left in the Warehouses, at most one every quarter of a second.

## Devices 0.96 · 20 Dec 2026: the Warehouse door

- Opening the Device (Enter): the Dramatic horn (Devices 0.95) replaces the fanfare made in code.
- In virtual play, the key, the bolt and the door at the start of a Call are the Port's Iron Gate opening. When the player then chooses **Open my Warehouse**, the Warehouse door swings open (Door Swing B).

## Year Clock 3.75 · Devices 0.94 · 20 Dec 2026: ambience button and the last recordings

- **Background ambience** (Clock control): a button turns it on or off (on by default, remembered). The six Ambient tracks (A, C, D, E, F, G; B is the same recording as A) play in a random order, round and round, under the Calls; quieter while the Herald speaks.
- **Year Four** now has its recording (shared by both games): every Herald message can now be played on the Port clock.
- **The telex (Short Telex 2)**: on the Clock for Herald notes, gossip, confessions and reclaims; on the Herald's Device for a new message and a reclaim request, and softly when a Device is armed.
- **Opening a Warehouse in virtual play**: Key Turn B, Bolt slide B and Door Swing B, on the Iron Gate's key, bolt and door. The physical Iron Gate keeps its own sound.
- **Thirty seconds** on the Devices: the designer's spoken reminder replaces the three whistles.

## Year Clock 3.74 · Devices 0.93 · 20 Dec 2026: the recorded Herald and the Clock's new sounds

**The Herald's voice (shared/herald).** The designer's recordings of every Herald message play on the Port clock, for the whole Chamber. The Herald starts each one from their Device: the message screen has **Play on the Port clock** (and **Stop the recording**). The clock shows "The Herald speaks" while it plays and lowers its ambience. Physical and virtual play each get their own Welcome, Year Ten, Silent Procession and Great Reveal; the Legend and the other years are shared. Year Four has no recording yet: the Herald reads it aloud. The Herald's Farewell plays by itself on the clock's closing screen.

**The Clock makes no sound of its own** (designer's rule): every sound made in code is silent, and only recordings play.
- The Port opens (each year, and each Silent Procession): Horn A, shortened to 4 s.
- A Call opens (and the Test button): Whistle A.
- Thirty seconds left: Bell D, a short strike.
- A Call ends, a Procession ends, the Port closes: Gates A.
- A year ends: "A year is complete and the iron gate locked", then the deep boom.
- The Port's ambience (Ambient A) loops quietly under the Calls, from the first year to the Decade in Review.
- Herald notes, gossip, confessions and reclaims: the telex, once its file is added (silent until then).
- The Decade in Review now runs to *Review The Lines* (1:45). The Formal Register runs to *Behold your Master* (0:56): every score has rolled by 0:33, the Herald speaks from 0:37, and the winner and the Brass Torch appear at 0:52, as he says "behold your Master".
- Still to come on the Devices (files not yet supplied): the telex as the Herald's chime, the key, bolt and door when a Warehouse opens, and the spoken thirty-second reminder.

## Devices 0.92 · 20 Dec 2026: the fly-over film

- The designer's film of the Port replaces the 3D fly-over and its music. The flight is the same for everyone; the plaque on the last warehouse shows the player's own number (`shared/fly/fly-01.mp4` to `fly-15.mp4`, about 4 MB each, the film's own sound). Each Device loads only its own film.
- The No. 7 and No. 6 signs on the warehouses passed on the way are now blank plaques, so no number but the player's own appears.
- Phones held upright show the film full width near the top with the card below; held sideways, the film fills the screen and the card sits on the left, clear of the number.
- If the sound is blocked, "Tap for sound" (or any tap) unmutes the film. If the film cannot play (Warehouse above 15, or no connection), the old 3D flight runs as before.
- The films are not kept by the service worker (sw v76): they stream from the site.

## Test Arena · 19 Dec 2026

- **test/arena/**: eight bot Industrialists play a whole virtual Decade in one browser page, with the Chamber Device, the Herald's Device and all eight Devices on screen and a running log of every action. Choose the game (Balanced, Advanced, Basic) and the pace; speed 1×, 2×, 4× or 8× (the Decade in Review always plays at 1×). Bots think at human speed by type (expert to novice); tap a Device to see it full size. Runs entirely in the browser on the test bench.
- shared/bench.js: on a test page, `&warp=N&w0=…` runs time N times faster, from a shared start, so the clock and the Devices keep the same time.

## Year Clock 3.73 · 19 Dec 2026: the Assistant never names the Iron Pact's Industry

- The Assistant (Basic and Balanced only) now says only whether your Iron Pact is in play: if so, look for it, hint and never tell, keep your Industry secret and don't share too much; if not, don't bother looking, keep your Industry secret and keep your handshake. It never names the Industry.

## Year Clock 3.72 · Devices 0.91 · 19 Dec 2026: no Assistant in an Advanced Decade

- The designer's ruling: the Assistant is offered only in Basic and Balanced Decades. In an Advanced Decade the Devices skip the choice (recorded as No Assistance) and the clock refuses it; the virtual Start Here and Shape of the Decade say so, and the clock's setup note reads "No Assistant".
- In Basic and Balanced Decades the Assistant again tells a player which Industry their Iron Pact is with and whether it is in play (new players do not know how the deal works).

## Year Clock 3.71 · Devices 0.90 · 19 Dec 2026: one term, the Iron Pact

- The designer's ruling: alliances, partners and pairs are all called **the Iron Pact** (or Iron Pacts) everywhere. "No Trade Block" in The Industries is now "No Iron Pact". The Trade Blocks keep their name as the six pairings an Iron Pact may be made from.
- Reworded: The Trade Blocks (physical and virtual), Start Here, The Shape of the Decade, the Year Ten and Proclamation II pages, The Industries, the Herald's messages for Years Two and Eight and the Great Reveal, the Iron Pact screens on the Devices and the Chamber Device, the Chairman's rulings, the Player Aids and the Chairman's Story.
- The Assistant no longer says whether an Iron Pact is in play, only which Industry it would be with (the deal is never explained).

## Year Clock 3.70 · Devices 0.89 · 19 Dec 2026: three games, Basic, Balanced and Advanced

- The designer's ruling after the 15,000-game study (19 Dec): **Basic** deals no Advanced Industries, at random, up to 10 Initiates (unchanged). **Balanced** (now the default) is the deal of 3.65: the Advanced Industries by table size and, from 7, the other Warehouses filled with whole Trade Blocks. **Advanced** shuffles every Industry available for the table together.
- The logic is never shown to players: the clock's notes, The Industries, The Trade Blocks and the Player Aids no longer describe how the Industries are chosen. The Chairman's app and the Chairman's Story say how to deal without the Chamber Device, and that the players are never told.
- The Chairman's app no longer warns about the number of Advanced Industries recorded (an Advanced game may hold any number).

## Year Clock 3.69 · Devices 0.88 · 19 Dec 2026: the ten-Essential Industries rescored

- The designer's ruling after Test 8 (1,000 games each at 8, 10 and 15 players): the Industries with ten Essentials now score as much as a successful Basic Industry, or more. **Industrial Wonder 50** (was 25), **International Trade 38** (was 20), **Weapons Manufacture 30** (was 20); still all or nothing, no Essentials bonus.
- **The Philanthropist's target at 15 Initiates is 40** (was 36); virtual play only.
- The Wonder's score is now read from its setting (score.js), like the others.
- Updated: The Industries (physical and virtual), the virtual table to 15, the printed Player Aids and the Chairman's Story.

## Year Clock 3.68 · Devices 0.87 · 19 Dec 2026: the Espionage reminder for the Chairman

- The Chairman's app shows an **Espionage in hand** reminder at the In-Hand check when the player entering should be holding Espionage: what it may see, the Industry card taken out first for a Warehouse, and the card placed at once inside the spied-upon Warehouse, never on its Landside.
- Force Majeure pages (physical and virtual) and the Chairman's ruling say the card goes in at once and bypasses the Landside (the app already did this in virtual play).

## Year Clock 3.67 · Devices 0.86 · 19 Dec 2026: Espionage is left with the spied-upon Warehouse

- Physical play now matches virtual play: after use, the Espionage card goes into the Warehouse that was spied on, as evidence of espionage (was: into the spy's own Warehouse). Force Majeure page, the Chairman's ruling and the In-Hand check note.

## Year Clock 3.66 · Devices 0.85 · 19 Dec 2026: the Philanthropist and the Detective at 11 to 15

- The Philanthropist's target at 11 to 15 Initiates (virtual play): 30, 32, 34, 35, 36 (designer). The Detective's points per right name stay 3, 3, 3, 2, 2 (set, no longer worked out from the target). The virtual Industries page shows both.
- Basic games confirmed: up to 10 Initiates, Industries drawn at random, no pairs.

## Year Clock 3.65 · Devices 0.84 · 19 Dec 2026: the Iron Pairs, the mimic Pawnbroker, Espionage into a Warehouse, new scoring, up to 15 in virtual play

The designer's balance changes after the virtual-play balance tests of 19 Dec (Tests 4 to 6).

- **Scoring** (`shared/score.js`): Banking, Cruise Lines, Food Retail, Hotels, Politics and Oil & Gas score 4 per scoring card (were 3); Fashion 5 (was 4); Property Development 8 per Timber + Ore pair (was 10). Every Essentials bonus is +2 (was +1).
- **The Pawnbroker, a mimic:** it scores only the legal cards in its Production Line, less 5 (was every card it holds, less 3), never below 0; what is left in its Warehouse scores nothing. It may lay none, or as many legal cards as it likes, from Year Five (Year Five included), and its whole Warehouse in Year Ten. It may never lay Force Majeure, and the Force Majeure penalties apply.
- **Espionage** (physical play) may also look at the cards inside a Warehouse: the Chairman first takes out its Industry card, unseen. In virtual play Espionage already looked inside the Warehouse.
- **The Iron Pairs:** with 7 or more Initiates in an Advanced game the clock deals the Advanced Industries (1 at 7, 2 at 8, 3 at 9, 2 at 10; in virtual play 3 at 11, 2 at 12, 3 at 13, 2 at 14, 3 at 15) and fills the other seats with whole Trade Blocks, both partners always in play. At 6 the deal is unchanged (1 Advanced and 5 Standard). Basic games are dealt as before.
- **Up to 15 Initiates in virtual play** (physical play stays 6 to 10). The deck takes more copies of each card past 10, and a second Force Majeure pool is shuffled in. Philanthropist targets 29 to 33 and Detective points 3, 3, 3, 2, 2 at 11 to 15.
- Updated to match: the Chairman's app (setup, rulings, duties, Warehouse count), The Industries (physical and virtual), Force Majeure, the Production Line, the Assistant's Pawnbroker tip and the Device's laying hint.

## Devices 0.83 · 19 Dec 2026: showing the In-Hand card, and the sleeve

- **Physical play:** each player is handed a **card sleeve** with their Order Pass, for the In-Hand card they carry. They may show any part of the card (its Source, its Resource or its Development), all of it, or none, to anyone or to no one. What they show is always true; what they say about it need not be. Updated on Start Here, In the Chamber · In the Port, the Code's Welcome page, and the Chairman's device (setup checklist and conduct ruling). Virtual play already worked this way (choose the parts, hold SHOW).

## 3.64 · 16 Dec 2026: Basic is every Industry but the Advanced

- **Basic** now deals from the ten Standard Industries (Newspapers and Weapons Manufacture included), with International Trade and the Industrial Wonder at 7 or more Initiates: every Industry but the four Advanced. It is open to 6 to 10 Initiates. **Advanced** is Basic with the Advanced Industries added (1 at 6, 2 at 7–8, 3 at 9–10).

## 3.63 · 16 Dec 2026: Weapons Manufacture in the Basic set

- **The Basic set now holds nine Industries:** Weapons Manufacture is added, so Politics has its Trade Block partner (designer). Basic is still for 6 to 8 Initiates, so one or more of the nine are left out at random each game.

## 3.62 · Devices 0.82 · 16 Dec 2026: the Wonder's line when time runs out

- **The Industrial Wonder must set its Production Line before its Year Ten Call ends.** If time runs out first, the clock turns every place not set as a Source face up, and it counts by its face. A record from Year Nine still stands if it was not changed. This is said on the Wonder's Device, in the Herald's Year Ten message (virtual) and on the virtual Industries sheet, and logged for the Review.

## 3.61 · Phones 0.81 · 16 Dec 2026: the designer's Herald texts, no Pins, Devices

- **The Herald's messages are the designer's own text** (the Word document of 16 Dec), with the agreed fixes. **The Legend of the Brass Torch** now opens the evening on the Herald's Device, before the Welcome (both kinds of play), and the Welcome follows when it is read. In virtual play the Herald starts **the Challenge** (was "the game").
- **No Pins, in either kind of play.** Numbers are deduced and remembered. Proclamation II is now **Of Honour and Deceit**. The Pins are gone from the Code, the Player Aids and the Chairman's device (setup checklist and Year One prompts).
- **Phones are now "Devices"** in every text a player reads: the screens, the clock, the Chairman's device and the Player Aids.
- **The Silent Procession** is two minutes in physical play (the Code and the aids now agree) and one minute in virtual play.
- **Your own Production Line:** on your Call you may turn it face up to study it, and face down again before you leave. It is now stated in the physical aids; the virtual app already allowed it.
- **The Industrial Wonder in virtual Year Ten** is prompted to set its Production Line: a highlighted panel, a reminder as the Port opens, and Leave the Warehouse refused until it is set.
- **The Iron Pacts** are declared in the Chamber. In virtual play the Herald now says the Devices must record them.

## Phones 0.80 · 16 Dec 2026: the legend of the Torch

- The Code's closing page: the Brass Torch has been *bestowed only eleven times in three hundred years* (it said twelve), and the new Master's house rules Brasshaven, and keeps its Torch lit, for as long as its Master rules. This follows the designer's legend of Thornhold, Aldric the Last and House Hollowell. Tonight's Torch is the twelfth.

## 3.60 · Phones 0.79 · 16 Dec 2026: a dead phone takes its Warehouse back

- **Taking a Warehouse back.** A new phone scans the Port clock's code and taps **My phone died: take back my Warehouse**, then its number. This works only after the old phone has been silent for 2½ minutes. Phones now check in with the clock every minute in virtual play.
- **The Herald approves without seeing the number.** If the Herald's own phone is the dead one, the host approves on the Port clock.
- **What moves with it.** The Warehouse moves with its cards, its In-Hand card, its Assistant choice and its Note Pad (backed up to the clock, never shown there). If the Herald's phone died, the Herald's role moves too. If the old phone wakes up, it is told its Warehouse has moved.
- **Every phone is told** that a phone has died and its Warehouse has moved. The number is not given.
- **Low battery warning** at 20% and 10% (Android only: iPhones do not tell a web page their battery level).
- **Charging reminders** in the Herald's Welcome and on the virtual Start Here sheet: charge your phone, keep it charging between Calls, and what to do if it dies.

## 3.59 · 16 Dec 2026: the Production Lines close by themselves

- The full-screen Production Lines now close by themselves after 20 seconds. This covers the end of Years Five to Ten and the button between years. A tap still closes them sooner. After Year Ten, the "begin the Great Reveal" button is therefore never left covered on a TV with no touch or mouse.

## 3.58 · 16 Dec 2026: a reloaded clock tells the phones at once

- When the clock (the TV) reloads, it now sends every phone where the game stands as soon as it reconnects. Before, the phones could show the old year until something changed. Found while filming a bot game.

## 3.57 · Phones 0.78 · 16 Dec 2026: never the Herald's own Call

- **The Herald cannot restart their own Call** (designer: it would be unfair). This covers the Call in the Port and the last Call of a year. The clock refuses it, and during that Call the Herald's button reads "Your own Call: no restart". The Herald can still restart the settling minute.

## 3.56 · Phones 0.77 · 16 Dec 2026: the Herald's restart and times

- **"Reset the last Call" is now "Restart this Call".** It restarts the Call that is in the Port now.
- **In virtual play, a restart is a true do-over.** The clock keeps the cards as they stood when each Call began, and a restart puts them all back. Kept from meanwhile: swaps between other players, and other players' Wonder records and Detective names.
- **The last Call of a year can be restarted for 90 seconds after the year closes,** until the Herald starts the next year (or, after Year Ten, until any Iron Pact or the Reveal). The Herald's phone shows "Restart the last Call of Year N". The year is reopened, the Clearing is undone and the last Call runs again from its full time.
- **The Herald sets the year's times.** Before each year starts, the Herald's phone shows the year's Call and settling times, with − and + in steps of 15 seconds. Calls can run 1:00 to 10:00; settling runs from none to 5:00. The new times apply to that year only. When the Herald taps "Tell everyone the new times", the clock and every phone show the notice.
- **Herald notices** (restarts and times) now appear as "From the Herald", not as Port gossip.
- The Chairman's Year Two notice on lies no longer covers the Herald's notice if the last Call of Year One is restarted.

## Phones 0.76 · 15 Dec 2026: recorded reminders

- **Your Call is next:** two toots of the deep factory horn.
- **Thirty seconds:** three quick factory whistles.
- **Leave Ironreach:** a deep cinematic boom.
- **Your title after Year One:** the Gold Star flourish.
- **The Herald's messages:** keep the chime made in code.

Each recording plays once, with the vibration as before. The chime is the fallback if a recording has not loaded.

## 3.55 · 15 Dec 2026: the Register to Da Vinci

- **Formal Register:** now played to *Da Vinci* (0:59). The scores roll up until 0:41, the Brass Torch is lit at 0:43 on the music's section change, and the farewell comes at 0:51.

## 3.54 · Phones 0.75 · 15 Dec 2026: recorded sounds

The designer's picks from the new sound library (sources in `shared/sfx/CREDITS.md`):

- **The Port opens (every Call):** the deep factory horn, on both dials.
- **End of every year:** the low brass horn, the same for all ten years.
- **Fly-over:** cut to 10 seconds, played to *Take the Crown*. The big hit lands at 9.5 s as the roof and number appear. If the sound is started late with the speaker button, it joins the music at the right point.
- **Iron Gate (phones):** a real latch, iron bolt and heavy creaking door, timed to the animation.
- **Decade in Review:** now played to *Industrial* (1:41). The whole Review is retimed to the music.
- **Brass Torch:** *Take the Crown* in full.
- **Card shipped or dispatched (virtual phones):** a machine clank.
- **Formal Register:** music unchanged, now played at the same loudness as the rest.

`shared/sfx.js` loads and plays the recordings. If one has not loaded, the sound made in code plays as before. The phones keep the Iron Gate, fly-over and clank for offline play (service worker v58).

## Year Clock 3.53 · Phones Rev 0.74 (15 Dec 2026): the end of a virtual Decade, checked
- Tested end to end: *Close the Pacts · begin the Great Reveal* → the Decade in Review (about 2 minutes, Iron Pacts chained, failed Essentials stamped, the Detective's names, Force Majeure left in the Warehouses, confessions in the Port Gazette) → it holds → *Begin the Register* (no PIN in virtual play) → the Formal Register and the Brass Torch → the farewell → *Close the Port* (no PIN) → every phone is told and lets go of its Warehouse. The same screens and music as physical play.
- Virtual wording: the hold says "Tap Begin the Register when the Chamber is ready"; the farewell and the phones no longer mention taking back an Order Pass; the closed screen says every phone has been told (no Chairman's device).

## Year Clock 3.52 · Phones Rev 0.73 · Chairman's device (15 Dec 2026): green leather
- The backgrounds of the Port clock, the phones (virtual screens included) and the Chairman's device are now **dark green leather, like an Edwardian writing desk**, in place of dark brown: a seamless pebbled-leather texture (`shared/leather.jpg`, made in code, 23 KB, kept offline on the phones) under a soft vignette. Panels and bars that were brown are now deep green; the brass buttons, lettering and parchment cards are unchanged.

## Year Clock 3.51 · Phones Rev 0.72 · Test Bench (15 Dec 2026): testing virtual play on one PC, with real phones too
- **Test bench** (`/test/`) runs virtual play: *Join all phones* scans every test phone in; *Everyone is in* on the Port clock; a **Herald** button on each test phone stands for scanning the Herald's code. At a Call the test phone uses its "tap your Warehouse" buttons in place of the camera.
- **With real phones** (tick box on the bench): the Port clock and the test phones talk over the internet relay, so your own phone or iPad can scan the Port clock on the bench and join the same game beside the test phones (`&net=1` in `shared/bench.js`).
- **Codes you can type:** the swap and pact codes are now six letters, printed under their QR codes, and the scanning screen has *No camera? Type the code*.
- **Game Setup:** the Chairman's PIN is no longer asked the moment the page opens; it is asked when a physical game is sealed (or with *Choose*), so the host can pick Physical or Virtual first.

## Phones Rev 0.71 (15 Dec 2026): the Insurance swap, as played at the table
- **Ruling (designer, both kinds of play):** the Force Majeure must be shown to Insurance; Insurance need not show its own card (it may, as it chooses), and the other Industrialist decides whether to swap without seeing it. Everything before the swap is the players' own talk; the app does only the swap.
- **Virtual:** Insurance's offer screen shows only the swap code and the five Force Majeure it may take (not its own card). After the scan, Insurance's phone shows the Force Majeure; the other phone shows only its own card ⇄ ?, and the clock no longer sends it Insurance's card at all. When both accept, each phone sees its new card whole, once, as it spins in; then it is hidden like any In-Hand card (hold SHOW).
- The Industries aid's Insurance entry says so (physical and virtual editions).

## Phones Rev 0.70 (15 Dec 2026): the In-Hand card, hold to show
- The whole card, both sides, is seen only once: as it spins in when you leave the Port.
- After that it is always hidden. *Your In-Hand card*: choose any of **Its Source · Its Resource · Its Development** (a Stranger Card: its Source, the card), then **hold SHOW** at the foot of the screen. The chosen parts show, large, only while the button is held; let go (or the screen turns off) and the card hides again. The player controls how long, and a peeking eye sees nothing afterwards.
- The virtual Player Aids say so (Start Here; In the Chamber · In the Port).

## Year Clock 3.50 · Phones Rev 0.69 (15 Dec 2026): the Assistant speaks in pictures
- As in the Industries aid: Developments as round icons, Resources as their pictures, Sources as their round emblems, Industries and Stranger Cards as small cards. **Two needed is drawn as two pictures**, never "×2". A tap on any picture shows its name.
- Fewer words throughout, e.g. "You urgently require [Weaponry][Weaponry][Ore] for [Oil & Gas]", "Negotiate, and look out for [Argent Peaks][Umberwild]", "Your Trade Block partner [Banking] is in play…", "In hand [War] Ship it on at your Call, or it costs 2."

## Year Clock 3.49 · Phones Rev 0.68 (15 Dec 2026): the Assistant (virtual play)
- **Who:** the players who chose *Activate Assistant* at the start. The Port clock reports them: "Warehouses 1, 5, 7 have requested assistance" (and *Assistance requested* with their numbers).
- **Where:** an **Assistant** button on their phone (on the watch screen, and in the Port's top bar). Each tap asks the Port clock, which knows every card, and shows its guidance, most pressing first: *Urgent* (red), *Take care*, *Well done* (green), *Advice*, *Note*.
- **What it says** (`shared/assistant.js`):
  - The Essentials still missing ("You urgently require Currency and Literacy"), and from Year Five or Nine the warnings ("you MUST still get … or Banking will score nothing"); or "Well done: you hold every Essential. Now focus on gathering more Gold: 3 points each."
  - Where to look: "Negotiate with the other Industrialists, and look out for cards from the Argent Peaks and the Ember Wastes"; whether what you need is held by others (bargain), still in the deck, or gone from the game.
  - The Trade Block: "Your Trade Block partner, Fashion, is in play and can be found in the Chamber. Enquire discreetly…", or that it is not in play.
  - Its own advice for Newspapers (Literacy steps), the Industrial Wonder, the Philanthropist (cards held, stay hidden), Insurance, the Pawnbroker and the Detective Agency.
  - The In-Hand card (keep it, offer it, ship that War on, play that Theft) and Force Majeure stuck in the Warehouse; a spied-on Warehouse.
  - The year: prepare for the Production Line (Years Three and Four), lay five (Five), the last year of the conveyors (Nine), Year Ten, the Iron Pact.
- It never names another Warehouse or says who holds what. Before a player's first Warehouse opening it says only how to begin (the Industry is met inside the Warehouse).

## Year Clock 3.48 · Phones Rev 0.67 (15 Dec 2026): the virtual start, simplified
1. **Everyone scans in** with the Port clock's code. The clock counts them; when all are in, the host taps **Everyone is in** (at least six).
2. The joining code goes; the clock asks the players to **choose their Herald** and shows **the Herald's code**, which the Herald scans with their phone's camera.
3. **The Herald's phone opens the Welcome by itself**; after it, one button: **Start the game**. Every phone flies over the Port and shows its number; then the one-time Assistant choice; then the Herald starts Year One.

## Year Clock 3.47 · Phones Rev 0.66 (15 Dec 2026): the Herald scans the clock's code, nothing to tap
- Virtual play: once anyone has joined, the Port clock itself shows a **Herald only** QR code: "Players: choose your Herald. Herald: scan this code with your phone's camera." No *Add the Herald* to tap, and nothing to choose on the Herald's phone: the code is a link, and the phone that opens it becomes the Herald's (joining it too, if it had not joined). *Reload the Herald* shows a fresh code.
- One tab per phone: when scanning a code opens the game in a new tab, the older tab stands down.

## Year Clock 3.46 · Phones Rev 0.65 (15 Dec 2026): the start of a virtual evening
The designer's order, built:
1. **The host sets up** the Port clock on the TV or a large screen (Virtual).
2. **Players scan the Port clock's QR code** and tap *Join the Decade*. No number yet: the phone waits in the Chamber and shows how many have joined; the clock shows the count (6 to 10).
3. **The Herald is chosen and recorded:** *Add the Herald* on the clock shows the Herald's QR code; the Herald taps *I am the Herald* on their phone and scans it. (*Reload the Herald* shows a fresh code to move it.)
4. **The Herald reads the Welcome** (a virtual draft with the basic rules run-down) from their phone, then taps **Open the Port**.
5. **Every joined phone is dealt a random Warehouse and flies over the Port at once.** The Decade is played with as many Warehouses as joined; the Industries are drawn for that number (Basic switches to Balanced above 8).
6. **One choice, once:** after the fly-over and the name, each phone asks *Activate Assistant* or *No Assistance*. The Port clock shows the Warehouse numbers that chose the Assistant. (What the Assistant does: to come.)
7. The Herald reads the short Year One message and starts Year One.
- Virtual drafts of the Herald's messages where they differ (Welcome, One, Two, Six, Nine, Ten, the Reveal): no Pins, the Procession round the screen, the Wonder and Detective on phones, the Iron Pacts on phones.
- The Chairman's device button is hidden in virtual play; the clock's wording follows the virtual start.
- The virtual Player Aids (Start Here, The Shape of the Decade) describe the new start.

## Phones Rev 0.64 (15 Dec 2026): the Player Aids for virtual play
- In virtual play the phone's Player Aids open a **virtual edition** of eight sheets (`join/codex/v_*.html`, built by `tools/virtual_aids/build.py`): Start Here, In the Chamber · In the Port, The Shape of the Decade, The Stranger Cards (both sheets), The Production Line, The Trade Blocks and The Industries. The Five Sources and What Each Source May Provide are the same in both.
- What they say: no Chairman (the app keeps the cards, the Herald reads and does not rule, rules are settled together in the Chamber); join with the Port clock's QR code alone; scan the Order Pass at your own Warehouse; Calls 15 s longer, the Port locks in the last 15; **if time runs out the app lays a random legal card for you** (in three places, boxed); Theft not bound by Odd ↔ Even; Espionage looks inside one Warehouse for as long as you like and is left there; FIRE! goes in by itself; the In-Hand card on the phone, shown only truthfully; no Pins; the Clearing; Production Lines on the Chamber screen from the end of Year Five; the Procession round the screen; Iron Pacts on the phones; the Wonder's record and the Detective's names on the phone; the Insurance swap phone to phone; Advanced Industries 1 / 2 / 3 by table size; unchecked confessions, kept respectful.
- Virtual Calls now show Odd and Even from Year One, since the Cardinal Rule is read in the Welcome (P7).

## Year Clock 3.45 · Phones Rev 0.63 (15 Dec 2026): Confessions on or off
- **Confessions** is a choice on Game Setup (On / Off), for both kinds of play. Off: no Confess button on the phones.
- **Virtual play:** confessions are not checked; each goes straight to the Decade in Review. **Physical play:** the Chairman still approves each one.
- **The Herald's reminder:** when confessions are on, the Herald's message before Year Two ends with "Confessions are open… Keep them respectful: nothing vulgar, nothing cruel."
- The first player of each year (unchanged, confirmed): no Warehouse goes first a second time until every Warehouse has gone first once; then the cycle starts again. The same draw runs in physical and virtual play.

## Year Clock 3.44 · Phones Rev 0.62 (15 Dec 2026): virtual play, the designer's corrections and the Great Reveal
- **No Order Pass to join in virtual play.** The Port clock's QR code carries the virtual flag; the phone shows *Take your Warehouse*, the clock deals it a random free Warehouse and the fly-over reveals the number. The printed passes are used only at the Warehouses, to open the Port at each Call.
- **Theft does not follow Odd ↔ Even** (it is not a shipment): any Landside but your own.
- **Time runs out before the compulsory cards are laid:** the app lays a **random** legal card from the Warehouse, issues the new In-Hand card and closes the Port. The Warehouse screen warns of this (the printed rules must say it too).
- **Espionage has no time limit:** the player looks for as long as they like, on their own Call's time.
- **Insurance's swapped card** may be used like any Force Majeure (shipped, placed, played); it only cannot be swapped again.
- **The deck's top card is no longer shown** in the Port: every card stays hidden until it is issued.
- **The Industrial Wonder** records *Land or Resource?* for the first ten places of its line at its Year Nine or Year Ten Call; **the Detective Agency** names the Industries at its Year Ten Call, both on their phones.
- **The Iron Pacts:** after Year Ten each pair makes its pact phone to phone (*Offer an Iron Pact* / *Scan a pact code*, both accept; one handshake each). The clock counts the pacts made.
- **The Great Reveal:** *Close the Pacts · begin the Great Reveal* on the clock scores everything from what the app holds (shared/score.js) and plays the same Decade in Review and Formal Register as physical play. A tie for the Brass Torch puts a show-of-hands choice on the screen for the Herald.

## Year Clock 3.43 · Phones Rev 0.61 (14 Dec 2026): virtual play, first working version
Choose **Virtual** on Game Setup and the app runs the cards. Physical play is unchanged.
- **The Port clock keeps every card** (`shared/vgame.js`, the rules engine). When Year One opens it deals tonight's Industries in secret, builds the deck by the canon rules (2 per Source per player, 3 into each Warehouse, then 1 Boom Time and 1 Force Majeure per player: 9 draws each) and keeps every Warehouse, Landside and Production Line. Phones hold no cards; each sees only what its Warehouse may see.
- **Each Call is 15 s longer** than its time to act (Year One 2:15 on Standard). In the last 15 s the Port locks and the In-Hand card is drawn.
- **On the phone (`join/virtual.js`, from the test bed):** a panel on the watch with the hidden In-Hand card and the Note Pad. At your Call: *Go to the Port*, scan the pass at your Warehouse (the camera inside the game, or tap the number), the Iron Gate, then the Landsides (Ship Through, place or play the In-Hand card, Theft, Espionage), *Open my Warehouse* (red warnings), Dispatch up to two, lay from Year Five, *Leave the Warehouse*, the spinning In-Hand card. The page reopens on the same step after a reload. If time runs out, the app opens the Warehouse and lays any card the year requires.
- **Rules the app enforces:** Odd ↔ Even, never your own Warehouse (in Year One the screens show no Odd or Even and a wrong shipment is refused with "The conveyors will not carry that."); FIRE! never moves and goes in at your next Call; Force Majeure in a Warehouse never moves; Year Five lays five (or all legal cards), Six to Nine one, Ten one or more; the Philanthropist and the Pawnbroker may skip laying from Year Six; Year Ten has no Ship Through, no Dispatch, no draw; the Clearing at the end of each year.
- **Insurance swap, phone to phone:** Insurance offers a swap code; the other phone taps *Scan a swap code*; both see the offer and accept. Insurance may take only a Force Majeure, once a year, and can never trade it on.
- **The Production Lines** (Sources only, with Warehouse numbers) fill the Chamber screen at the end of each year from Year Five, and on *The Production Lines* button between years. **The Silent Procession is one minute** round that screen.
- **The Herald's Reset the last Call** puts the player back in their Warehouse (the Landside stays closed; the card drawn is kept).
- **Still to build:** the Great Reveal and scoring for virtual play; per-phone encryption (today every phone shares the game key); the Detective's naming.

## Year Clock 3.42 · Phones Rev 0.60 (14 Dec 2026): the Chairman returns for physical play; 6 to 10 Initiates
- **Physical play keeps the Chairman:** with Gameplay set to Physical, Game Setup asks for the Chairman's PIN again ("Set by the Chairman before the Welcome"), sealing goes on to pair the Chairman's device, and the clock's controls ask for the PIN. **Virtual** play has no Chairman: no PIN field, no pairing, the controls open freely.
- **6 to 10 Initiates** (the game is not played with fewer than six Industries): Game Setup, the phones' demo and the test bench start at 6.
- **Advanced:** 1 Advanced Industry at 6 Initiates, 2 at 7–8, **3 at 9–10**. **Basic:** 6 to 8 Initiates (Property Development stays in).

## Year Clock 3.41 (14 Dec 2026): Gameplay and Industries on Game Setup
- **Gameplay: Physical or Virtual.** Physical is the game as played, with the printed cards and Warehouses. Virtual (the app deals the cards and keeps the Warehouses) is a placeholder while it is built; for now the clock runs the physical game either way.
- **Industries: Basic, Balanced or Advanced** (Advanced replaces "Competitive").
  - **Basic:** the Industries with short Essentials that score from one Resource: Banking, Cruise Lines, Food Retail, Hotels, Fashion, Politics, Oil & Gas, Property Development. Up to 8 Initiates (greyed out at 9–10).
  - **Balanced:** being playtested; until then it deals the usual Industries (the ten Standard, with International Trade and the Industrial Wonder at 7 or more).
  - **Advanced:** every Industry, with Advanced Industries by table size: 1 at 4–6 Initiates, 2 at 7–8, 3 at 9–10.
- **Tonight's Industry cards (physical play):** the clock draws exactly one per Warehouse by those rules and shows the cards; whoever sets up shuffles them face down, deals one into each Warehouse and returns the rest to the box unseen. **Draw again** redraws. They redraw by themselves when the number of Initiates or the mode changes.

## Year Clock 3.40 (14 Dec 2026): Game Setup
- The first page is **Game Setup**, set before the Welcome. No Chairman and no PIN on it: the PIN field is gone, a PIN kept from an earlier game is cleared, and the clock's controls open freely.

## Year Clock 3.39 (14 Dec 2026): no Chairman needed; the Herald can be added first
- **The Chairman's PIN is optional and off by default.** Setup no longer asks for it, sealing goes straight to *Year One awaits* (no Chairman's device pairing step), and the clock's controls open without a PIN. A Chairman who wants one taps **Set one** on the setup screen (then pairing works as before); **Remove** clears a PIN kept from an earlier game.
- **Add the Herald appears as soon as one phone has reported**, not only when every phone has. The Herald's own phone must have scanned its Order Pass first (the clock knows the Herald by that phone's Warehouse); nobody else need have.

## Phones Rev 0.59 (14 Dec 2026): the Iron Gate in the game
- **At the start of each Call**, the phone of the player called plays **the Iron Gate**: a key turns in the brass lock, the steel bolt is pulled, the heavy wooden doors drag open on stone onto the light of the Port (about 4 seconds, with sound and buzzes), then the **Enter Ironreach** card as before (without its chime, since the gate has sounded). No other phone shows it.
- The gate is one shared piece, `shared/iron-gate.js`, with its sound in `shared/gate-sound.js`; the phones and the test bed both use it. Both are kept for offline use by the phones' service worker.
- The test bed opens the same gate when the right Warehouse pass is scanned.

## Test bed: a plainer Iron Gate sound (14 Dec 2026, late)
- The gate's sound is now three real-world sounds and nothing musical: **a key turning** (a little grind, two dry clicks, the lock's clack), **a steel bolt pulled back** (a rough metal slide that stops with a dull thunk), and **a heavy door dragging across a stone floor**. Made from shaped noise in a small stone room; no tones, no sweeps. The picture keeps time with it; the Port opens at 4.3 s.

## Phones Rev 0.58 · test bed (14 Dec 2026, late): scanning stays in the game on iPhones; a heavier Iron Gate
- **Phones:** **Scan your Order Pass** now opens the camera inside the game on every phone, iPhones included (Safari, and Chrome or Firefox on iOS, which use Safari's engine). The browser's own reader where it has one (Chrome on Android), otherwise jsQR, bundled in `shared/` (Apache 2.0, licence in `shared/jsQR-LICENSE.txt`). It reads an Order Pass, and the Port clock's code too, so a phone that has not yet met the clock can scan it here (**Scan here** on the Iron Gate screen). The very first scan of the Port clock still uses the phone's camera app, since that is what opens the game. If the camera is refused, the phone says how to allow it (on an iPhone: Settings › Safari › Camera).
- **Test bed, the Iron Gate:** heavy wooden doors with iron straps and studs, a steel bolt in iron brackets and a brass lock plate. The key slides in and turns, the bolt is drawn back and slams, the gate shakes, the doors swing open onto the light of the Port. Timed to a new sound (`proto/call/gate-sound.js`, made in the browser): the key going in, a ratchet and a tumbler's clack, the steel bolt scraping and slamming home, the wooden door groaning open over a deep rumble, and a deep wooden boom as it comes to rest; low notes doubled an octave and two up so phone speakers carry them; a stone-hall echo and a compressor over all. The phone buzzes with each blow.

## Test bed: the printed Order Passes open the Iron Gate (14 Dec 2026, late)
- **Scan your Warehouse** opens the phone's camera inside the test bed and reads the designer's printed Order Pass QR codes (Pass N = Warehouse N, by the hidden code word each pass carries). The tap row stays as a fallback.
- The right pass: **the Iron Gate** fills the screen; the brass lock and bolt slide back with a heavy bolt-and-clunk sound, the gates swing open with a creak and a thud, warm light from the Port, then the Landsides. The phone buzzes too.
- Any other pass: a low double buzz and a red line ("That is Warehouse 2's pass, not yours. The Port stays shut."). A code that is not a pass is refused too.
- The test now starts as **Warehouse 1** (any of 1–8 in the ⚙ drawer); saved tests start fresh once.
- QR reading uses jsQR 1.4.0 (Apache 2.0), bundled in `proto/call/` with its licence, so nothing is loaded from elsewhere. Sounds are made in the browser; no sound files.

## Test bed: a Call (14 Dec 2026, evening)
- The In-Hand card shows as a card at the foot of the Landsides (tap it to place it), not just its name.
- Card codes are SOURCE-RESOURCE-DEVELOPMENT (A-Go-c, S-Tr-m); Stranger Cards SOURCE-XX (U-FI, V-BT); face down, the Source alone (W6 A). The code keyboard joins them with hyphens as you tap.
- **Note my whole Warehouse**: one push notes every card in it on one line, with the year.
- **The Call is 15 s longer than its time to act:** a 2-minute Call runs 2:15. The last 15 s are the In-Hand reveal with the Port locked, so the player keeps their full time to act; then the phone returns to the Chamber by itself. No gap between Calls (an earlier 15 s changeover was dropped the same evening).
- **Reopens where it was:** closing the phone or reloading brings back the same screen and step, the Port included, with the time that is really left (the timer runs on the clock's time, not the phone's).
- From your Warehouse, the action is **Dispatch** (the button reads *Dispatch to…*), not ship; Ship Through stays for the Landside.
- The Insurance swap screen leads with the five Force Majeure cards (the only cards Insurance may take), shows the card you give, and a scan code drawn like a real one, labelled as a stand-in.
- A hidden In-Hand card now says HIDDEN. When it is a Stranger Card (no Resource or Development), its buttons read **Show its Source** and **Show the card**.
- **Leave the Warehouse** (red, in the Warehouse): finish early and draw the In-Hand card at once; you cannot go back in. The clock still runs for the whole Call, so the next Industrialist waits as usual.
- **The Production Line, face up for its owner:** a tap anywhere on the line turns every card face up, another turns them all face down.
- **Red warnings** before opening the Warehouse: always, that there is no going back to the Landside (every Landside closes for the Call); and, when the In-Hand card has not been placed, it will go into the Warehouse and cannot be shipped through once the Landside closes.
- The Note Pad's code keyboard opens with **SHIP TO-** and **DISPATCH TO-**: tap a card's code, then one of them, then a Warehouse, for "A-Go-c DISPATCH TO-W4".
- The Note Pad: every Source letter shows in its Source's colour, in the notes and on the code keyboard (S blue, A red, V orange, U green, E gold). Turned sideways, the notes sit on the left and the keyboard on the right, each scrolling on its own; upright, the keyboard scrolls in a smaller box so more notes show.
- The Note Pad: × deletes a line; **Clear the whole page** (tap twice). Codes never break across lines.

## Test bed: a Call in the fully app-based game (14 Dec 2026)
- `proto/call/`: a clickable mock-up of one Call for the P9 design, on one phone, with made-up cards and nothing sent anywhere. The Chamber (the number shown only while held; the In-Hand card hidden, showing only the Source, Resource and/or Development chosen), the call to the Port, scanning your own Warehouse (any other stays shut), Ship Through across every Warehouse's Landside (Sources only, yours face up), Open my Warehouse (the Landside closes), Dispatch and the Production Line, the Note Pad with tap-to-note codes and a code keyboard, and the Port locking 15 s before the end as the new In-Hand card spins in.
- Stranger Cards: Theft (a blind steal from a rival Landside, by Source), Espionage (one Warehouse, 10 s, the card left there; the spied-on Warehouse shows it), War (placed like a card), FIRE! never moves, Insurance may lay Force Majeure, and the Insurance swap phone to phone (scan, both accept).
- The Source box on every card uses round icons cut from the designer's five Source pictures (`join/codex/img/src_*.webp`), in colours matched to them: Sapphire Coast blue, Argent Peaks red, Verdant Expanse orange, Umberwild green, Ember Wastes gold.
- The ⚙ drawer sets the test: your Warehouse, the year, the Call length, your In-Hand card, Banking or Insurance, and whether a spy has been in.

## Year Clock 3.38 · Phones Rev 0.57 (14 Dec 2026)
- The Port clock's pause sign reads **Clock Paused** (it said "Paused by the Chairman"); the phones say the same.

## Phones Rev 0.56 (14 Dec 2026)
- Every armed phone now says "The Port clock is paused" (it said the Chairman had paused it), since the Herald can pause it too.
- Tested on the bench during a running Call: the Herald's Pause froze the clock (100 s left stayed 100 s), Resume ran it on, Reset put the same player's Call back to its full two minutes, and Reset while paused restarts and stays paused.

## Year Clock 3.37 · Phones Rev 0.55 (14 Dec 2026): the Herald's controls
- While a year runs, the Herald's phone (and no other) shows **Pause the clock** (it becomes **Resume the clock**, in red, while paused) and **Reset the last Call**.
- Reset restarts the Call now in the Port from its full time (or the settling minute, if the year has just opened). A second tap within 5 s confirms; the first names whose Call it is. The Port clock posts "The Herald has restarted this Call".
- Both use the Port clock's own Pause and Restart this Call, so the Chairman's controls work as before.

## Year Clock 3.36 · Phones Rev 0.54 (14 Dec 2026): the new Herald
- **The players choose their Herald.** No Herald's card, no QR code, no PIN code. While the Port clock shows *Year One awaits*, once every Initiate has reported, **Add the Herald**: the Herald gives their Warehouse number in private (everyone else looks away) and the phone holding that Warehouse becomes the Herald's for the Decade. The clock shows only *The Herald is ready*.
- **A message before every year, and after Year Ten**, on the Herald's phone alone (`join/herald-text.js`, drafts to be written with the designer): a scrolling parchment page to read aloud at the Herald's own pace, **Start again** or **Finish**. Then one button: **Start Year One** (Two, Three…). The year starts at once; the button goes, and the Herald's phone is like every other until the next year. *Read the message again* stays beside the button until then.
- **The Silent Procession is two minutes** and is started from the Herald's phone: before Year Six (after its message; Year Six can start only once the Procession is over) and after Year Ten. The Port clock shows the countdown full screen with a gate sound at each end; every phone shows a Procession bar.
- **Reload the Herald**: a small button at the foot of the clock's waiting and Great Reveal screens, to move the Herald to another Warehouse or a replacement phone. If the Herald's Warehouse is re-scanned on a new phone, the Herald moves with it.
- The Chairman no longer opens Year One; the Herald's PIN code is gone from setup; the Herald's old buttons (proclamations, Sources on the clock, The Code to every phone) are gone. The Chairman's Procession timer defaults to two minutes.
- Phones that reconnect together get the clock's state too (a burst of hellos gets one more state at its end).
- Test bench: the Herald's card button removed (use Add the Herald on the bench's Port clock).

## Phones Rev 0.53 (14 Dec 2026)
- The demo (`join/#demo`) goes on past the fly-over: a **Player Aids** button opens every Player Aid as a player sees it, The Industries included, scored for the number of Initiates chosen in the demo. Back to your Warehouse flies again; Start over returns to the invitation.

## Phones Rev 0.52 (14 Dec 2026)
- The Scoring Reference is retired. Its Industry table repeated The Industries; the rest now opens The Industries as "How the Industries Score": the Essentials rules, the Philanthropist's starting score and the Detective's points per right name by table size (this table's column lit up), and which Industries are in play.
- The Philanthropist and Detective Agency screens show this table's numbers. A phone last left on the Scoring Reference reopens on How the Industries Score.
- Player Aids now nine buttons; the printed Player Aids ten sheets. Start Here, the Welcome proclamation and the Sources page no longer point to a Scoring Reference.

## Phones Rev 0.51 (14 Dec 2026)
- The Industries: one Industry per screen. Swipe, or tap ‹ ›, or tap a dot. The phone reopens on the last Industry read.
- Pictures only: the Industry card, its Essentials as icons (a double is shown twice), and what it scores as icons and numbers.
- New Resource icons cut from the clean Resource art (Trade, Influence, Ore, Gold, Food, Citizens, Timber, Textile, Oil, Exotics); Developments use their emblems; the Industrial Wonder's Sources use the Source card backs.
- Tap any picture to see its name for a moment. The red seal opens the "Breaks the rules" text, for the Industries that have any.
- 7+ and ♛ (Advanced) marks on the cards. The Philanthropist shows this table's starting score.
- The printed Industries sheet is unchanged.

## Year Clock (Chamber Device)

| Rev | Date | Changes |
|---|---|---|
| 3.35 | 14 Dec 2026 | Herald cue for the Welcome: every Player Aid is on the table from the start, and on every phone |
| 3.34 | 14 Dec 2026 | **Test bench** (`test/`): the Port clock, the Chairman's device and four to ten phones on one page of a computer browser, talking inside that browser with their test data kept apart from any real game (`shared/bench.js`, switched on by `?bench=`). In test mode the setup screen's relay check says no relay is used |
| 3.33 | 13 Dec 2026 | **P7: no partial reveals** (designer, after Beta 1: players disliked the drip feed). The Welcome teaches the Cardinal Rule; at its end every Player Aid is uncovered and the Herald's Send opens the whole of The Code on every phone. Herald cues for Years One to Three no longer name aids to uncover. The Order of Access shows Odd in brass and Even in steel from Year One |
| 3.32 | 13 Dec 2026 | **P6 rules update (after Beta 1).** Terms: Source cards (Sapphire Coast, Argent Peaks, Verdant Expanse, Umberwild, Ember Wastes), face down, the Sweep, Production Line, Essentials, The Code. The Port clock shows *What Each Source May Provide*. **Year Nine warning:** a banner on the Port clock through Year Nine and gossip to every phone as it opens: the last year the conveyors run; in Year Ten no Ship Through and no Dispatch. The end plaque and Review follow the new Great Reveal (private count, Iron Pacts sealed by handshake in the Chamber, second Silent Procession, then the Review); the Review shows *Essentials missing* |
| 3.31 | 13 Dec 2026 | **The first to the Iron Gate cycles** (designer, after Beta 1: being first in Year One felt unfair). Each year the first Warehouse is drawn only from those that have not yet been first; the rest of the Order of Access stays random. With fewer than ten Industrialists, once every Warehouse has been first the cycle simply starts again, with no other adjustment. Kept per Decade (cleared by a new Decade); reopening a year draws from the same pool. Without the app the Chairman does the same with the Order Passes, using the Ledger to see who has been first |
| 3.30 | 11 Dec 2026 | The Port clock accepts the Herald's "send" at the end of the Welcome (from the Herald's phone only) and tells every phone to add Chamber & Port, Scoring and Lands. Year One cue text updated |
| 3.29 | 11 Dec 2026 | The Herald's cues name the Player Aids to uncover: Aid 1 out from the start; Aids 2–4 during the Welcome; Aids 5–7 at the Honour of the Pin; Aid 8 after the Warning. Year Ten: no Ship Through, no Dispatch |
| 3.28 | 11 Dec 2026 | **What each Land may hide, on the Port clock.** The Herald's phone can call up a landscape display, without the frame, of the ten Resource cards under their five Lands and the five Developments with their Lands, for the Welcome; the Herald puts it away from the phone, a tap on the screen closes it, and opening a year closes it. Only the phone holding the Herald's card is obeyed. Terms: *Force Majeure* for every calamity |
| 3.27 | 10 Dec 2026 | **Setup screen fix.** The Herald's PIN code row had squeezed its label into a one-word column (the longer button text from the terms pass). Labels now keep a sensible width, the buttons read *Herald: choose* / *Herald: change* (the row's label already says PIN code), *Not set* is shown in dark red instead of pale brass, and on narrow screens each row's control drops below its label |
| 3.26 | 10 Dec 2026 | **The Clearing.** The end-of-year screen reads *the Chairman makes the Clearing* (the designer's name for moving every Landside into its Warehouse) |
| 3.25 | 6 Dec 2026 | **Terms.** The Herald's Codex is now **the Herald's Code**; every PIN is a **PIN code** (the Chairman's PIN code, the Herald's PIN code, the PIN code keypad); every scannable code is a **QR code** (the joining QR code) |
| 3.24 | 6 Dec 2026 | **Calls set year by year.** The setup's single Call length becomes the *Pace of the Calls*: Standard (One 2:00, Two 1:45, Three–Four 1:30, Five 3:00, Six–Eight 1:30, Nine 1:45, Ten 1:15), Relaxed (+15 s every year) or Brisk (−15 s, except Years One and Five), with the table shown. Not scaled by player count. The Chairman's −15 / +15 (controls or device) changes the current year only; the next year opens at its own length. Year One's settling time is a minute longer. The length is shown in large bold figures on the waiting screen (*Calls this year 3:00*) and beside the year during play |
| 3.23 | 6 Dec 2026 | **The Chamber Device.** Every mention of "the iPad" now reads "the Chamber Device": the shared screen in the Chamber running the Year Clock, which may be an iPad, a PC display, or a TV receiving a cast from a phone |
| 3.22 | 6 Dec 2026 | **The Great Reveal on the Chamber Device itself.** If no Chairman's device is paired, or it has failed, the Chairman can score the Reveal on the Chamber Device: the end screen shows *Score the Great Reveal on this Chamber Device* (Chairman's PIN) while no Review has arrived, and the Chairman's controls have the same button. It opens the Chairman's app inside the clock, talking to the clock directly (no pairing, no relay): record the Industries and lines, count the Warehouses, approve the confessions (the clock passes them over with the names), score, and start the Review and Register as usual. The frame closes by itself when the Review begins |
| 3.21 | 6 Dec 2026 | **The Review and the Register from the Chamber Device, with the Chairman's PIN.** Once the Chairman's device has sent the Decade, the clock keeps it (through a reload too, until the Port is closed or a new Decade begins). The hold bar has a *Begin the Register* button (Chairman's PIN), and the Chairman's controls gain *Play the Decade in Review* and *Begin the Formal Register*, so the evening can finish even if the Chairman's device fails |
| 3.20 | 6 Dec 2026 | **The Warehouse column replaces the Starting column** in the Decade in Review. Each row's Warehouse (right) shows its three starting cards from the start. When a card laid in the line exactly matches a starting card still in the Warehouse, that card leaves the Warehouse as the line card appears, and the line card gets a **blue frame** (laid from the starting hand). At the end the Warehouse shows the starting cards still there and every calamity face up, with every other card as one stack of backs carrying its count. The lines start further left |
| 3.19 | 6 Dec 2026 | **The Formal Register rolls up.** Every name (each Iron Pact as one line) appears at 0 from the first note of the Fanfare, in name order. Then, one at a time in a random order, a line lights up, its score rolls up to its total and the board re-ranks, with places shown for every line counted so far. After the last roll the winner turns gold with the Brass Torch at 0:40; the thanks and farewell at 0:48 while the music runs down; then the farewell screen (Close the Port). No separate second-place reveal |
| 3.18 | 6 Dec 2026 | **Canon v1.11. The new Decade in Review and Formal Register, timed to music.** The Chairman's device sends the whole Decade to the clock in small parts (it reports how many arrived). *Start the Decade in Review* plays *Steampunk Winners Finale* (2:00): the Industrialists with name and Industry, Iron Pacts linked by a brass chain; the starting Warehouses; one row per Warehouse with Year Five's five cards and one column for each of Years Six to Ten (Boom Time framed green, Force Majeure red), while **the Port Gazette** ticker carries the approved confessions with the player's name, lighting up that row (every year's messages finish before the next column); what was left in each Warehouse (calamities by face, the rest as backs and a count) after a break; the Detective Agency's names, right or wrong; failed foundations with a stamp sound and banner. The music is never faded; the pace compresses for longer games. Then the board stays up and the ticker bar reads *The Port holds its breath*. *Begin the Register* plays *Steampunk Winner Fanfare* (1:07): last place up to third from 0:01.5 to 0:31; the final two at 0:35 (no places or scores, alphabetical); the winner, score and Brass Torch at 0:40; second place's score at 0:50; thanks and farewell from 0:58; then the farewell screen (Close the Port). The music is primed on the Chamber Device's first touch; if it is still refused, a *Tap to start the music* button appears. The old stepped slides, gossip and yearly draws are gone from the Review |
| 3.17 | 5 Dec 2026 | Year Six's cue describes the new Silent Procession (one minute in the Port, on the Chairman's timer) and says the Herald opens Year Six |
| 3.16 | 5 Dec 2026 | **The Herald opens the year from the Herald's phone** (Years Two to Ten), with the Herald's PIN. The PIN never travels: the phone sends a hash of it with a fresh nonce, and the clock checks it against the Herald's PIN (or the Chairman's). Three wrong PINs lock the phone out for 30 seconds. The PIN pad on the clock works as before |
| 3.15 | 5 Dec 2026 | **The Herald's phone**: the clock records which phone scanned the Herald's card (the joining screen says when it is ready; the Year One cue reminds the Herald to scan it). **Players' names**: names given on the phones are kept and passed to the Chairman's device. **The Chairman's word on lies**: when Year One ends, the clock posts Port gossip by itself, a few seconds later: "An Industrialist need not tell the truth at all times. But a lie found out may cost you dearly. Take care, and weigh the risk." |
| 3.14 | 1 Dec 2026 | Stays awake more reliably (shared keep-awake: the Screen Wake Lock, or a tiny silent looping video where the browser has none; taken again on any touch and whenever the page returns) |
| 3.13 | 1 Dec 2026 | Fix: the end screen ("The Great Reveal") had no Chairman's controls, so a clock reopened after a finished Decade, or without the Chairman's device, could not move on. The ⚙ now shows there too (Chairman's PIN): Farewell and close the Port, or New Decade |
| 3.12 | 1 Dec 2026 | The Decade in Review notes each swap with Insurance; calamities show in Insurance's line in the Register |
| 3.11 | 29 Nov 2026 | The Decade in Review, paced and with sound: **The Industrialists of Brasshaven** (each Industry card turns over beside its Warehouse number and the Industrialist's name, one at a time); the first-day cards and each year's cards are dealt one by one (a card sound each); the year's moments, gossip and confessions follow one at a time, each with its own sound (FIRE! crackle, calamity toll, Boom Time chimes, the confession chord). Larger cards on the year slides. The Register shows each Industrialist's name |
| 3.10 | 29 Nov 2026 | The Register: an Iron Pact (two Warehouses on one step, including the Brass Torch) now sits side by side, so it fits a 16:9 TV screen |
| 3.9 | 29 Nov 2026 | **Port gossip**: a line posted from the Chairman's device appears as a banner in the Chamber (with a soft chime) and is passed to every phone. **Confessions** from the phones are kept here and passed to the Chairman's device. **The Decade in Review**: before the Register the Chairman steps through slides of the whole game (the starting Warehouses, each year's draws with FIRE!, calamities, Boom Time and confiscations, the gossip and the approved confessions) |
| 3.8 | 29 Nov 2026 | The end of the Decade: after the Formal Register the Chairman's device (or the Chairman's controls) brings up a farewell screen. **Close the Port**, with the Chairman's PIN, tells every phone and the Chairman's device that the Decade is over and clears the Decade from the Chamber Device (its settings stay); then "Set up a new Decade". The PIN pad now shows above the Register |
| 3.7 | 29 Nov 2026 | The Chairman, then the Herald, choose their PINs in private before setup; the Honour of the Pin cue: "Uncover the Force Majeure sheet or board" |
| 3.5 | 27 Nov 2026 | Year One is the Chairman's: the locked screen reads "Chairman: open Year One" and takes only the Chairman's PIN (or the Chairman's device); from Year Two the Herald opens each year as before. The end of each year now sounds a higher steam toot-toot (two short blasts) instead of the long whistle; changeovers are unchanged |
| 3.4 | 27 Nov 2026 | Layout: the red "Stand ready" panel now drops into its own column at the right edge, beside the clock, so the Order of Access and the year line stay visible on the left. The clock sits a little left of centre. Portrait is unchanged |
| 3.3 | 27 Nov 2026 | The clock releases the Chairman's device when that device signs itself out |
| 3.2 | 27 Nov 2026 | The relay account: a "Relay token" field on the setup screen (your ntfy token, kept on this Chamber Device, with Show and Check). The line under it shows the allowance: signed in as, plan, messages left today, when it refills (or the free allowance for this Wi-Fi). The token travels inside the join code and the Chairman's code, so every device's messages count against the account. A red strip warns whenever the relay refuses a message (allowance used up, token refused, no connection) |
| 3.1 | 26 Nov 2026 | Pairing the Chairman's device is now step 2 of setup: sealing the clock opens the pairing code at once, waits for the device (✓ Paired and locked), then Continue (or pair later). The locked screen also has a "Chairman's device" button behind the Chairman's PIN |
| 3.0 | 26 Nov 2026 | The Formal Register in the Chamber, stepped by the Chairman's device: each Warehouse with its Industry, every card recorded at the Reveal dealt onto the screen, and its score counting up; lowest to highest; then "The Port falls silent · And now the Brass Torch"; the winner with flame, sparks, fanfare and steam whistle; second place announced last |
| 2.9 | 26 Nov 2026 | The Chairman's device: Chairman's controls → "Chairman's device" shows a code only the Chairman sees. The first device that scans it and enters the Chairman's PIN is locked to the Decade ("Release the Chairman's device" frees it). The clock obeys its remote commands, sends it the year's state, and keeps its sealed backup |
| 2.8 | 26 Nov 2026 | From Year Two (after the Cardinal Rule is proclaimed) the Order of Access shows Even numbers in steel and Odd numbers in brass |
| 2.7 | 26 Nov 2026 | The clock tells the phones the state of the year whenever it changes (a Call starts, a pause, +30 s, a year opens or ends), and answers any phone that says hello |
| 2.6 | 26 Nov 2026 | Two PINs: the Herald's PIN opens each year (after the Codex reading; the Chairman's PIN works too as a fallback) and the Chairman's PIN alone opens the Chairman's controls (pause and more). Steam gauge: the needle's hub is now a small brass cog with a slotted steel cap that turns with the needle |
| 2.5 | 26 Nov 2026 | Private reminder: at every 30-second warning (and when a year opens, for the first to be called) the clock signals the phone holding the next number. The Chamber Device display is unchanged |
| 2.4 | 26 Nov 2026 | Secret numbers: the Chamber Device never shows which Pass a phone holds, only how many Initiates have reported (plain brass studs); Year One's Order of Access is now drawn at random like every other year; players are called Initiates until Year One is over; Passes may be rescanned until the Chairman opens a year, which seals them; Chairman's controls → Join screen can unseal them; Herald's cue for Year One updated |
| 2.3 | 26 Nov 2026 | Live joining: sealing the clock creates tonight's game key; the locked screen shows a "Join" QR code with the seats (filled as phones claim their Order Pass) and a link light; tap the QR for a full-screen join screen; Chairman's controls → "Join screen · seats" lets the Chairman release a seat (tap twice); a soft clank when a phone joins; New Decade makes a new key |
| 2.2 | 26 Nov 2026 | Steam gauge: the mechanical step now also works during the settling minute; at the end of every Call (and of the settling minute) the needle ticks down to the last mark at zero, then sweeps back to the start while the whistle blows |
| 2.1 | 26 Nov 2026 | Steam gauge only: digital time window removed and the In Port number plate moved up into its place; no numbers on the marks except the timer setting (e.g. 3:00, or 1:00 while settling) at the start of the scale; "IRONREACH CLOCK" and *Time is of the Essence* set much larger below the hub (Brasshaven Works removed); mechanical needle step: a kick back, a jump past the new mark, and a settle |
| 2.0 | 26 Nov 2026 | New layout: Order of Access tokens staggered in a zigzag down the left (all 10 fit), clock right of centre and as large as the screen allows; at 30 s a large red panel over the left side reads "Stand ready at the Iron Gate" with the next number flashing; steam gauge needle steps every 5 s like an old station clock (10 s on Calls over 5 minutes), no shake, with a mark for every step; player number moved up inside the plate; "MINUTES" replaced by *Time is of the Essence* (Brasshaven Works kept). Applies to both dials |
| 1.6 | 26 Nov 2026 | Revision numbers on every screen; CHANGELOG; update notice on the setup screen; cache-busting link from the site root |
| 1.5 | 25 Nov 2026 | Steam gauge: 5-second steam whistle and steam when the Port opens; gauge plate reads "To the Gate" while settling |
| 1.4 | 25 Nov 2026 | Steam-gauge dial (needle, danger band, lamp, whistle steam at 30 s); "Dial" choice in setup and "Switch dial" in the Chairman's controls; brass ring kept |
| 1.3 | 25 Nov 2026 | Deep Iron Gate sound (clank and two low tolls), distinct from the warning chime; "Test the bells" plays both |
| 1.2 | 25 Nov 2026 | "In Port" wording; 30-second call to "Stand ready at the Iron Gate"; "The Port is open" gates with who exits and enters; front page that opens the clock |
| 1.1 | 25 Nov 2026 | Settling minute before the first Call of each year (adjustable 0–3:00) |
| 1.0 | 25 Nov 2026 | First Year Clock: random Order of Access (number order in Year One), adjustable Call timer, 30-second warning, PIN lock at the end of each year, Herald's cues, Chairman's controls |

The Rev 1.0–1.1 brass-ring version is kept on the `v1-brass-ring` branch.

## Joining prototype (phones)

| Rev | Date | Changes |
|---|---|---|
| 0.50 | 14 Dec 2026 | **One sheet at a time.** An open Player Aid sheet has no section buttons along the top and no previous/next links at its foot: only A−, A+ and **Return**, which goes back to the home page (the Herald's proclamations keep their links, to read in order). The *Continue reading* button is gone: a sheet left open is still open when the phone wakes, and reopens where it was if the phone reloaded the page. **The Industries** shows each Industry's card beside its Essentials (with the Development emblems), score and *Breaks the rules*, as the Code's pages did. Offline cache v27 |
| 0.49 | 14 Dec 2026 | **The Code is retired; the Player Aids carry every rule.** Every sheet is on every phone from the moment it joins (no reveals at the Welcome). Sheets are named, not numbered: buttons, page titles and every cross-reference. The proclamations reach the Herald's phone only, for reading aloud; other players see the ten Player Aid sections only. *The Code* button is now *Continue reading* (it still opens the last page read), with no unread-pages count; the Herald's *open The Code on every phone* button is gone. Offline cache v26 |
| 0.48 | 14 Dec 2026 | **A button for each Player Aid.** Under *The Code*, a *Player Aids* panel lists the sheets in their printed order: *Start Here · How to Play* (full width), then 1 Chamber & Port, 2 The Shape of the Decade, 3 The Five Sources, 4 What Each Source May Provide, 5–6 The Stranger Cards, 7 Scoring Reference, 8 The Industries, 9 The Trade Blocks, 10 The Production Line. Each opens its sheet; a locked one says when it opens. Start Here and Chamber & Port are open from the moment a player joins, like the printed sheets on the table; the rest at the end of the Welcome. New pages for Start Here, The Five Sources (the Gazette) and the Trade Blocks; the reader's tabs follow the aid order, then the proclamations. The separate *Scoring* button is now the panel's *7 · Scoring Reference*; every other control is kept (Hold to remind me, The Code reopening at the last page read, the page kept when the screen goes off, In Stock, On Order, Trade Register, confessions, name, the Herald's buttons). Offline cache v24 |
| 0.47 (pages) | 13 Dec 2026 | Chamber & Port: the Cardinal Rule plaque; two rows whose *You may not* text sat in the *You may* column now line up. Stranger Cards: no one knows which Force Majeure are in the deck. Production Line: the Laws of the Procession. Honour of the Pin: *Your number is no longer yours to hide.* |
| 0.47 | 13 Dec 2026 | **P7: the whole Code at the end of the Welcome.** Every page (proclamations, Player Aids, Production Line, Industries) unlocks together when the Herald sends it at the end of the Welcome, or when Year One opens; no tab is sealed after that. The Welcome teaches the Cardinal Rule; the Honour of the Pin explains the Pin; the Shape of the Decade has a row for the Welcome and no sealed rows. The Herald's button reads *Herald · open The Code on every phone*. Offline cache v23 |
| 0.46 (pages) | 13 Dec 2026 | Text of The Code brought into line with the Word master while re-typesetting the booklets: the Scoring Reference's Philanthropist row now reads *Target (below) − every card held − Force Majeure penalties*; the Honour of the Pin points to the Player Aids, not the old Reference Sheet; Aid 9 names Player Aid 10 and says the Year Nine In-Hand card may be laid in the Production Line but not shipped |
| 0.46 | 13 Dec 2026 | **The Code remembers the last page read** (designer: players close their phones and want the last page, mostly Scoring, quickly to hand). *The Code* button now opens the chapter and place last read, even after the player pressed Close (new pages still open first, with their badge). A new **Scoring** button beside it opens the Scoring Reference in one tap, once that page has been earned. Offline cache v22 |
| 0.45 | 13 Dec 2026 | **The last page stays put** (players at Beta 1: switching the phone off sent them back to the home screen). Switching the screen off no longer closes The Code or the register (In Stock, On Order, Trade Register). The open view and how far it was scrolled are kept on the phone, so it is still there when the phone is switched on, and reopened there if the phone unloaded the page while asleep. Closing it on purpose returns to the home screen as before. A view from more than eight hours ago is not reopened. Offline cache v21 |
| 0.44 | 13 Dec 2026 | **The Code** (formerly the Herald's Code), P6 text throughout: Source cards and face down, the Sweep, Essentials (missing any: the Industry scores nothing and its Iron Pact fails), Ship Through finished before the Warehouse opens, shipments final, the Year Ten warning in the Warning, Proclamation IV and the Shape of the Decade (new Year Nine row), the new Great Reveal in Proclamation VI and an excitable Proclamation VII. Basic rules no longer carry Industry exceptions. **New pages:** Aid 9 *The Production Line* (with the table layout diagram) and Aid 10 *The Industries* (what each Industry scores and which rules it breaks). *Interim timing, to be decided:* The Industries arrives with the Scoring Reference at the end of the Welcome; The Production Line arrives with the Shape of the Decade at the Warning. Confessions are *one message*. The Herald's buttons show and send the Sources. Offline cache v20 |
| 0.43 | 11 Dec 2026 | **The Herald's Code starts with Before the Welcome on the Herald's phone.** Once the Herald's card is scanned, that phone holds Before the Welcome as its first chapter, and the Welcome cue opens there; its *next* button leads straight to I · Welcome. Other phones never see that tab. **Chamber & Port no longer gives away later rules:** the Production Line rows and the "Lay cards" step appear only once a player holds Proclamation IV (Year Five); the Insurance exceptions and the mention of Lines appear from the Honour of the Pin (Year Two). "Lay Calamities" now reads "Lay Force Majeure". Offline cache v19 |
| 0.42 | 11 Dec 2026 | **Chamber & Port, Scoring and Lands now wait for the Herald.** Phones no longer receive these three chapters when they join or when the Welcome starts. At the end of the Welcome the Herald presses **Herald · send Chamber & Port, Scoring and Lands to every phone** (shown on the Herald's phone only, before Year One opens), and every phone receives them at once. If the Herald never presses it, the pages arrive when Year One opens. The Herald's Welcome cue now reminds them of the button. Offline cache v18 |
| 0.41 | 11 Dec 2026 | **Fix: the phone's Lands, Scoring and Welcome pages.** Since the rebuild the phone-only layouts were skipped, so the Lands page showed the printed table with full-width Land pictures that ran off an iPhone screen. Restored: each Land as a card with its two Resources and two Developments, and its four card designs two by two; Scoring with Industry art; the Development emblems in the Welcome. Checked at iPhone width (375 px): no page wider than the screen. Offline cache v17 |
| 0.40 | 11 Dec 2026 | **The phone's Herald's Code follows the Player Aids' timing**: *Chamber & Port* from joining; *Scoring* and *Lands* from the Welcome; the Welcome once Year One opens; the Honour of the Pin and the Stranger Cards from Year Two; the Warning and the Decade from Year Three. Rebuilt from the 24-page booklet: chapters are now found by their headings, so the booklet can be re-paginated without breaking the phones. Offline cache v16 |
| 0.39 | 11 Dec 2026 | The Herald's phone: **Herald · show the Lands on the Port clock** (and *put the Lands away*), for the Cards section of the Welcome. Offline cache v15 |
| 0.38 | 11 Dec 2026 | **The Herald's Code, designer's revision of 11 Dec 2026.** The Welcome rewritten: Places of importance, The Call (four actions), The Cards (Land cards), Stranger cards, Your In-Hand card, **Ship Through and Dispatch** (Dispatch: up to two cards from your Warehouse), Of trust; the Iron Gate rhythm section removed. The Honour of the Pin: Gossip and confessions, alliances as Iron Pacts ("with"), Force Majeure and Boom Time, The End. Year Five, the Procession, Year Ten and the Reveal shortened. Reference pages: *Dispatch up to two*. Offline cache v14 |
| 0.37 | 10 Dec 2026 | The Herald's Code: the Detective Agency needs *a legal Production Line* (no longer "10-card"). Offline cache v13 |
| 0.36 | 10 Dec 2026 | The Trade Blocks box is taken off the Force Majeure page again (the designer chose a full Trade Blocks page in the printed Player Aids instead; on the phone the Trade Blocks stay in the Honour of the Pin). Offline cache v12 |
| 0.35 | 10 Dec 2026 | The Herald's Code's *Force Majeure, continued* page now carries **the Trade Blocks and the Iron Pact** (the six pairs, the four Advanced Industries without a partner, one handshake each, combined score or both nothing), unlocked with the Force Majeure from Year Two. Offline cache v11 |
| 0.34 | 10 Dec 2026 | **The Herald's Code, designer's revision.** The phone's Herald's Code rebuilt from the revised booklet: the Welcome's new wording (the Chamber, Ironreach, the Doubles, the Clearing, the Settling; the Chairman is silent in the Port), the new Chamber and Port table (topics, stock records may be shown, no photography, no tampering with devices, clarifications only in the Chamber), five steps of a Call, Depression and War played during Ship Through, Espionage discarded into your Warehouse, the Pawnbroker counts from its fourth card and not Force Majeure, the Detective needs a 10-card Production Line. Topic rows of a table show as italic headings; empty cells are left out. Offline cache v10 |
| 0.33 | 6 Dec 2026 | **Terms.** The Herald's Code (formerly Codex) throughout the phone, its tab and reader, rebuilt from the renamed booklet with the new cover; PIN code and QR code throughout ("That QR code is not an Order Pass"). Offline cache v9 |
| 0.32 | 6 Dec 2026 | "The iPad" now reads "the Chamber Device" on the joining screens. Offline cache v8 |
| 0.31 | 6 Dec 2026 | **The name maker**: on the name screen, *A gentleman*, *A lady* or *Surprise me* fills the box with a Brasshaven name (a title, a Christian name and a foundry surname, now and then double-barrelled, e.g. Inspector Rupert Bellowick, Duchess Perpetua Emberbottom). Each tap gives a new one; the player may edit it, use their own, or leave it blank. Names may now be up to 40 characters (the Year Clock keeps 40) |
| 0.30 | 6 Dec 2026 | Canon v1.11a in the phone Codex: the Philanthropist and the Pawnbroker lay in Year Five and may stop from Year Six (Scoring Reference); lines are public from Year Six (Proclamation V). Offline cache v6 |
| 0.29 | 6 Dec 2026 | Canon v1.11: the phone Codex rebuilt (the Welcome no longer says which Industries are left out; the four Industries that stand alone; the foundation may lie anywhere in the Line; the new Great Reveal; the Scoring Reference with the three tiers, the Pawnbroker and the Detective Agency). The Trade Register lists the Pawnbroker and the Detective Agency. Offline cache v5 |
| 0.28 | 5 Dec 2026 | **Herald · open Year …**: while the Port waits between years (Years Two to Ten), the Herald's phone shows a gold button that asks for the Herald's PIN and opens the year on the Port clock |
| 0.27 | 5 Dec 2026 | **The Herald's card**: after joining, the Herald scans the Herald's card (a printed QR, `#h=`); the phone becomes the Herald's. Whenever the Port clock waits on a proclamation (before Years One, Two, Three, Five, Six and Ten, and when the Decade ends), the Herald's phone alone chimes and opens that proclamation to read aloud ("Your cue, Herald"), with a gold button to reopen it. The other phones still receive each proclamation in their Codex once its year has opened. A second phone scanning the card takes it over. **Your name**: after the fly-over each player is asked how the Port should call them (their own name or their persona, up to 30 letters; "Not now" allowed, changeable later with "Your name"). It goes to the Port clock and the Chairman's device, for the Decade in Review. **Port gossip** before Year Two shows as a notice like any gossip. The Herald's code is on the Pass test sheet (`join/passes.html`) |
| 0.26 | 1 Dec 2026 | **Begin the watch** keeps the phone awake more reliably (same keep-awake as the Chairman's device). A Pass scanned by the Chairman's phone goes to the Chairman's page whenever that page has been opened in this browser (paired or not), and the players' gate now offers "Chairman checking this Pass?" when the phone has not joined a game |
| 0.25 | 1 Dec 2026 | The designer's Insurance card replaces the placeholder (Trade Register, Codex); the offline store is renewed so phones pick it up |
| 0.24 | 1 Dec 2026 | Insurance in the Trade Register and the Codex (canon v1.10); FIRE! is held in hand |
| 0.23 | 29 Nov 2026 | A confession is now at most 70 characters |
| 0.22 | 29 Nov 2026 | **Confess to the Chairman**: from Year Two, one private line (140 characters) through the Port clock. Port gossip shows as a notice |
| 0.21 | 29 Nov 2026 | When the Chairman closes the Port, the phone shows a farewell and lets go of its seat |
| 0.20 | 29 Nov 2026 | Scoring Reference: the Philanthropist's box gives this game's starting score (from the number of seats) and how it falls; the table of targets is gone |
| 0.19 | 29 Nov 2026 | The Lands go by their proper names: Sapphire Coast, Argent Peaks, Verdant Expanse, Umberwild, Ember Wastes (Codex Lands chapter, Trade Register) |
| 0.10 | 27 Nov 2026 | Uses the relay token carried in the Port clock's code; "did not answer" now says when the relay is refusing messages |
| 0.9 | 26 Nov 2026 | The player's private register, open from the start of Year One: In Stock and On Order (whole cards, two to a row; "+ Add a card" at the top opens all 20 card faces by Land plus Boom Time, newest first; ✕ to remove, with Undo) and the Trade Register (the 13 Industries, each with two pickers: ? or 1 to the number of players). Kept only on the phone; nothing automatic |
| 0.8 | 26 Nov 2026 | The Port screen: "Enter Ironreach" when the player's Call begins, then their own countdown with a brass ring; "Thirty seconds · Finish and prepare to leave" and "Leave Ironreach" at the end; Calls before yours and Calls left in the Decade; leaving the Port after Year One brings the title "Industrialist of Brasshaven" with a fanfare; the Herald's Codex on the phone, pages unlocking through the Decade (Year One: 6–10; after the player's Year One Call: 21–23; Year Two: 11–15; Year Three: 16; Year Five: 17; after Year Five: 18; Year Ten: 19; after Year Ten: 20) |
| 0.7 | 26 Nov 2026 | The watch never shows the number: a keyhole gear and "Your Warehouse" instead. The number appears only while the player holds "Hold to remind me". The 30-second alarm no longer shows the number either |
| 0.6 | 26 Nov 2026 | The watch: after the reveal, "Keep watch" keeps the phone awake on a small Warehouse screen; at the 30-second warning before its Call it plays a soft low chime, glows brass with its number and "Stand ready at the Iron Gate", and vibrates (Android). Every year, all Decade. Reopening the page goes straight to the watch |
| 0.5 | 26 Nov 2026 | Fix: a scan that opens in a tab already showing the Port page now reloads it and reads the new code (before, nothing happened) |
| 0.4 | 26 Nov 2026 | The number stays secret until the roof reveals it: Pass codes carry a hidden token (`#t=…`) instead of a number, and are wiped from the address bar; scanning a Pass goes straight through the Iron Gate into the fly-over, no button; "Initiate" wording; "Your first secret" after the reveal; rescanning allowed until the year opens (the latest phone to present a Pass takes it, and the other phone is told); "Tap for sound" when the camera opened the page; demo now at `join/#demo`; Pass sheet prints QR codes only, with the number on a trim-off tab |
| 0.3 | 26 Nov 2026 | Live joining: scanning the Port clock's QR stores tonight's game key and plays the gates and fanfare; the phone's own camera scans the Order Pass (`join/#p=N`), which opens the Iron Gate screen; the claim goes to the clock over the encrypted relay; accepted → the fly-over, refused → the reason (Pass held by another phone, not in play tonight, this phone already holds a Pass, clock not answering); "Scan it here" on browsers that can, "Type the number" fallback; demo mode kept when opened with no code; Order Pass QR test sheet (`join/passes.html`) |
| 0.2 | 26 Nov 2026 | The fly-over now crosses a lamp-lit games table: the game box and both books (Chairman's Story on the Herald's Codex) in 3D, a miniature industrial district with brick factories, smoking chimneys and gasholders, and a river with an iron bridge in front of the warehouses. Even camera pace. Sounds: high bells removed; fanfare, steam and deep tones kept; a brass "ta-da" when the warehouse is revealed |
| 0.1 | 26 Nov 2026 | `join/`: standalone prototype of a player's arrival. Brass gates and fanfare ("Welcome to Brasshaven"), "Present your Order Pass" (number picker until the camera is added), then a 3D fly-over of the Port of Ironreach at dusk built from the folded warehouse art, ending above the player's own roof. No live link yet |

## The Chairman's device (`chair/`)

| Rev | Date | Changes |
|---|---|---|
| — | 14 Dec 2026 | Setup and rulings: every Player Aid on the table from the start, Start Here on top; sheets named, not numbered |
| — | 13 Dec 2026 | **P7.** Year One no longer keeps the Cardinal Rule secret: the Call box and the rulings say it was taught in the Welcome. Setup: keep Aids 2–10 covered until the Welcome ends, then uncover them all at once |
| — | 13 Dec 2026 | **P6.** Scoring through the shared engine: Essentials; Insurance untouched by Force Majeure; the Philanthropist pays Force Majeure penalties as well as counting the cards; the Industrial Wonder scored from its Year Nine record. New Year Nine box to record the Wonder's positions 1–10 (Source or face) at the end of its Call. The Call box: Ship Through finished first, shipments final, *Last year of shipping* in Year Nine, no Dispatch in Year Ten. **New Great Reveal flow:** record the Production Lines alone, count, Detective, Iron Pacts sealed in the Chamber (closing the ledger), second Silent Procession (one minute), then scores. Quick rulings and setup checklist in the new terms |
| — | 11 Dec 2026 | Setup checklist and quick rulings: which Player Aid is uncovered when (Aid 1 with the Order Passes; 2–4 at the Welcome; 5–7 at the Honour of the Pin; 8 after the Warning) |
| — | 11 Dec 2026 | **Terms.** *Force Majeure* replaces *calamity* in every message, ruling and score note (scoring unchanged); *Dispatch* for shipping from the Warehouse (the In-Hand penalty, the Call screen, quick rulings, *A Call*); *Land cards* in the setup count |
| — | 10 Dec 2026 | **Insurance named falsely** (shared/check.js): if the Warehouse Insurance names does not show Insurance's old card at its Call (or by year's end), the calamity Insurance took is withdrawn from its Warehouse and leaves the game; nothing else happens to Insurance (it used to lose its next card, shipping and draw). The device shows *Insurance named falsely* with the calamity to withdraw, privately after the Call or at the Clearing, and a *Withdrawn* button; also before the Great Reveal. Other void claims are unchanged. The swap test (200 games) still shows no honest player hurt and every cheat caught. Quick rulings: Insurance's naming rule; the Detective Agency's line is a legal Production Line (no "10-card") |
| — | 10 Dec 2026 | **The Great Reveal, card after card.** *Record the line* opens the card picker and it stays open while the Herald turns the line: each tap adds the next card, the title shows which card is next, a strip shows the last six recorded with *Undo last*, and *Cancel* closes it when the line is done. For the Industrial Wonder the five Land backs sit at the top (left Land-side up) above the faces (turned), so the whole line goes in without leaving the picker; Insurance's picker includes the calamities. The picker's title bar stays in view while scrolling |
| — | 10 Dec 2026 | **The three starting cards in one go.** At setup, tapping a Warehouse's starting card opens the card picker with three slots at the top; each card tapped fills the next empty slot and the picker stays open until all three are recorded, then closes by itself. Tap a chosen card to clear it; *Clear all three* empties the slots. Opening a full set replaces the slot tapped and closes |
| — | 10 Dec 2026 | **The designer's changes of 10 Dec 2026.** *Scoring* (shared/score.js): the **Pawnbroker** scores every card it holds but Force Majeure, minus 3 (was every card minus 5), and now takes the calamity penalties (Theft −1, War −2, Depression −3). *Counting the Warehouse*: the Espionage stepper reads *played or stuck* (a played Espionage is discarded into its player's own Warehouse); the note says who counts what. *Quick rulings*: Counsel (rule questions only in the Chamber, with everyone present; silent in the Port), new *Conduct in the Chamber* (stock records may be shown, no photography, no tampering with devices) and *A Call* (five steps); the Pawnbroker, Espionage, War and Depression, the Philanthropist, the Detective Agency (a legal 10-card Production Line) and *Landsides and the Clearing* brought up to date. The In-Hand check notes that a played Espionage goes into the Warehouse |
| — | 6 Dec 2026 | Terms: the Herald's Code, the Chairman's PIN code, QR code (pairing: "scan its QR code") |
| — | 6 Dec 2026 | **On the Chamber Device** (`#local=`): the app can run inside the Port clock with no pairing and no relay, its messages going straight to the clock; used for the Great Reveal when the Chairman's own device is missing or failed |
| — | 6 Dec 2026 | Canon v1.11a: the Port note for the Philanthropist and the Pawnbroker from Year Six (they may choose not to lay); quick rulings for the Pawnbroker and the Production Line updated; a new quick ruling, Lines are public from Year Six |
| — | 6 Dec 2026 | **Canon v1.11.** **Setup:** one step records each Warehouse's Industry (picker grouped Standard / 7 or more / Advanced) with its three starting cards; warnings for too many Advanced Industries, International Trade or the Industrial Wonder below 7 players, or a duplicate. The separate Insurance step is gone (the device works out Insurance from the record). **Year Ten:** the Detective Agency's names, recorded privately in the Port tab. **The Great Reveal:** handshakes, then each line card by card (Industrial Wonder: Land or Resource; Insurance's calamities), no verdicts in the Port; then each Warehouse counted privately (total and each calamity); then scoring. **Scoring:** the Pawnbroker (cards − 5, no calamity penalty), the Detective (points per right name by table size, −1 per wrong, all right wins outright). **The Review:** send to the Chamber Device, start the Decade in Review, begin the Register, farewell. Quick rulings updated (tiers, foundation anywhere, Pawnbroker, Detective, the Great Reveal) |
| — | 5 Dec 2026 | **The Silent Procession timer** (canon v1.10b): everyone stands in the Port for one minute. The Clock tab has "The Procession timer", and a banner on The Call tab offers it when Year Five has ended: a steam whistle begins it, a bell rings with 10 seconds left, a long whistle (and a buzz) ends it; −15/+15 s before starting (30 s to 3 min). The Procession ruling is updated |
| — | 5 Dec 2026 | **Players' names**: names the players give on their phones fill in the Industrialists' names (Great Reveal) by themselves; a name the Chairman types wins. **Setup** has a new step: keep the Herald's card for the Herald, who scans it after joining |
| — | 3 Dec 2026 | **The linked swap (canon v1.10a)**: Insurance's swap is now checked from both ends. When Insurance shows a calamity, the Chairman asks it privately which Warehouse gave it and taps that Warehouse; only that Warehouse may then show Insurance's card. A swapper who comes first is accepted for now and settled by Insurance's Call. **Void claims**: anyone who shows Insurance's card without a real swap (a swap between two ordinary players, or a lucky duplicate card) is caught at Insurance's Call and pays at their next Call (card taken back, no shipping, no draw); Insurance naming a Warehouse that never shows its card is void the same way. In Year Ten the Chairman removes the card before the Reveal. The Decade in Review shows only the true swap. Logic in `shared/check.js`; tested over 800 simulated games (honest players never penalised; every misuse caught) |
| — | 1 Dec 2026 | Stays awake all Decade: the Screen Wake Lock or, where the browser has none, a silent looping video; taken again on any touch and whenever the page returns |
| — | 1 Dec 2026 | **Insurance** (canon v1.10): Setup records which Warehouse received it (only the Chairman knows); the In-Hand check accepts Insurance's swap (Insurance: its card or any calamity; another player: the card handed to Insurance, once a year, never a calamity of Insurance's); calamities can be laid in its line at the Reveal and score 5 each. **FIRE! is now the In-Hand card** for the year and is checked at the next Call. New rulings |
| — | 29 Nov 2026 | Reveal, the Decade in Review: the Industrialists' names (optional), used in the introduction, the confessions and the Register |
| — | 29 Nov 2026 | Clock tab: **Port gossip** (presets or your own words) and **Confessions** (approve or decline). Reveal: **4 · The Decade in Review**, stepped on the Chamber Device before the Register. Every In-Hand check is now kept for the whole Decade |
| — | 29 Nov 2026 | Setup: **The starting Warehouses**: record the three Resource cards dealt into each Warehouse (for the Chronicle; can be done while the Herald gives the Welcome). The device now also keeps every card handed out, year by year, for the whole Decade |
| — | 29 Nov 2026 | The Great Reveal goes in Warehouse number order: the next Warehouse is lit. After the Register, "Farewell on the Chamber Device". A bar confirms when the clock has closed the Port |
| — | 29 Nov 2026 | Setup and the card picker name the Lands by their proper names (setup also gives the plain word, to match the decks) |
| 0.7 | 27 Nov 2026 | New Setup tab (shown first until Year One opens): the deck and room worked out for the number of players (Warehouses, Pins, cards per Land, the deal, Boom Time, Force Majeure, deck size, Industries, Order Passes) as a checklist that remembers its ticks; how many Initiates have reported; and "Open Year One", which only the Chairman can do |
| 0.6 | 27 Nov 2026 | Rulings tab → This device → "Sign out and clear this device" (two taps): tells the clock to release it and wipes everything it holds. A Chairman's code scanned into a tab that already shows the page now reloads and reads it |
| 0.5 | 27 Nov 2026 | Uses the relay token carried in the Chairman's code; pairing and the status line say at once when the relay is refusing messages |
| 0.4 | 26 Nov 2026 | Prompts for every Call: the first 15 seconds bring a full-screen In-Hand check (the card they should hold, ✓ or ✗; closes when answered or after 15 s); 15 seconds before the end of the Call a full-screen draw page (all cards; tap the one handed over). The draw page stays open across the changeover and records for the player who is leaving; it is skipped if already recorded on The Call page, in a penalty year or in Year Ten |
| 0.3 | 26 Nov 2026 | The Great Reveal: close the Iron Pacts ledger; reveal each Warehouse in any order (Industry, Production Line card by card with "Land or Resource?" for the Wonder, the Warehouse's card count and calamities); Complete shows only "The foundation stands" or "You failed and must depart the Port in haste"; the Chairman scores alone (Boom Time, foundations, calamities, zero floor, Trade Block Pacts, the Brass Torch and its tie-breaks with a show of hands); then steps the Formal Register on the Chamber Device. Scoring engine in `shared/score.js` |
| 0.2 | 26 Nov 2026 | No Ledger: the device keeps only the card handed over this year, shows it for the In-Hand check at that Warehouse's next Call, and then lets it go. No history is kept |
| 0.1 | 26 Nov 2026 | First version. Pairing by the Chamber Device's Chairman code and the Chairman's PIN, locked to the Decade. **The Call**: who is In Port (follows the clock, or pick a Warehouse), the In-Hand check against the card handed at their last Call with the penalty spelled out, the Cardinal Rule as the Warehouses they may ship to, this year's duties, and recording the card handed at the Iron Gate. **Clock**: pause, +30 s, next Call, restart, Call length, open the year (Herald absent), end the year. **Ledger**: every card handed out, by Warehouse and year. **Pacts**: Iron Pacts recorded as they are made, one handshake each. **Rulings**: the quick rulings. Records backed up, sealed, on the clock and restored to a replacement device |
