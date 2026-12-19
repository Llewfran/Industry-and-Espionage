/* The Herald's messages: one before each year, and one after Year Ten.
   THE DESIGNER'S TEXT (16 Dec 2026), from 'The Heralds Messages' Word document: edit the wording there and send it back.
   The Herald does not teach the rules: the Herald points the Chamber to the Player Aids, marks what matters this year, and gives the tale its voice.
   Each entry: title, the html to read aloud (plain <p>, <b>, <i>), proc: true when the Silent Procession follows the reading,
   and before: a message read first (the Legend, before the Welcome). */
window.HERALD_TEXT = {
  'legend': { title: 'The Legend of the Brass Torch', html: `
<p><i>Rise, Initiates, and hear how this city came to be.</i></p>
<p>Before there was only <b>Thornhold</b>. A walled town of mud and smoke, ruled from a keep of black stone by a line of kings, each crueller than the one before. They taxed the harvest while the children went hungry. They sold justice to the highest bidder. They hanged those who complained and rewarded those who flattered. For two hundred years the crown of Thornhold grew fat, and its people grew thin.</p>
<p>But beneath the crown, something was stirring. In the mines, the forges, the docks and the counting-houses, the working families of Thornhold grew strong. They learned to dig deeper, build faster and trade further than any king had imagined. And they learned that what one family could not do alone, many families could do together.</p>
<p>The last king’s name is not remembered. History took it from him, and gave him another: <b>Aldric the Last.</b> In the winter of his tenth year, the families rose as one. They broke open the brass-bound gates of the keep, and the crown of Thornhold fell into the mud where it belonged.</p>
<p>Then the families made a vow, and it still binds this Chamber tonight: <b>never again a king.</b> No one would rule this city by birth or by blood. Whoever led would have to prove it, by skill in industry, against every rival, before the eyes of all.</p>
<p>So the first <b>Decade</b> was called: ten years of contest, of bargain and betrayal, of building and of ruin. And when it ended, one house stood above the rest: <b>House Hollowell</b>, miners of copper and zinc. Their head, <b>Master Mallmuel Hollowell</b>, gave the city a new name, the name of the metal his family had dragged from the earth. <b>Brasshaven.</b></p>
<p>From the old gates of Thornhold the families smelted the first <b>Brass Torch</b>, and Mallmuel lit it in the Hollowell hall. It burned there for as long as he ruled.</p>
<p>A Master rules for life, or until they choose to stand down for the good of the city. Only then is a Decade called. When a new Torch is lit, the old flame is put out. But the house that held it keeps that unlit Torch forever, as a mark of honour no one can take away.</p>
<p>In three hundred years, the Brass Torch has been cast <b>eleven times.</b> Ten houses keep a cold Torch in their halls. Only one has ever won two: <b>House Varrenmoor.</b> Look around this Chamber tonight, and ask yourself whether you could repeat the achievement of the Varrenmoor family.</p>
<p>The gates of Thornhold are nearly melted away. Enough remains for one more Torch: the <b>twelfth</b>.</p>
<p><i>Initiates, Brasshaven is waiting for its next Master.</i></p>` },
  1: { title: 'The Welcome', before: 'legend', html: `
<p><i>Initiates be welcome.</i></p>
<p>Tonight your great houses gather, and for ten years this city will be yours to build, to bargain over and to betray.</p>
<p>Each of you holds a Warehouse, and each of you hides an Industry. Tell no one which. Even your Warehouse number is a secret: guard it.</p>
<p>Before you lies everything you need. Refer to your Device for guidance and every other Player Aid on the table or in your hands. Read them. The Chamber does not keep secrets about the law; only about each other.</p>
<p>One law above all, and I will say it once: <b>Odd to Even and Even only to Odd. Never to thine own.</b> The Port will make the message clear.</p>
<p>Keep a keen eye on your Device. It will set the lead and call you to the Iron Gate. When it does, go without delay, for your time in the Port is short.</p>
<p><i>The Port is open. Let the Decade begin.</i></p>` },
  2: { title: 'Of Honour and Deceit', html: `
<p><i>A year has passed, and Brasshaven has learned your faces but not your fate.</i></p>
<p>Remember that a word in the Chamber costs nothing and is worth exactly that. An Industrialist need not remain truthful, but a found lie may derail your best plans.</p>
<p>Look to <b>The Trade Blocks</b>: somewhere in this Chamber an Iron Pact could be found. Somewhere, too, is your rival.</p>` },
  3: { title: 'The Warning', html: `
<p><i>The foundations are being poured.</i></p>
<p>In two years the Production Lines begin. What you hold then is what you will build with. Look again at your <b>Essentials</b> in The Industries: an Industry missing even one will fall and fail.</p>` },
  4: { title: 'Year Four', html: `
<p><i>The city grows restless.</i></p>
<p>Next year the Production Lines await your first cards. Mark them now and make ready.</p>` },
  5: { title: 'The Year of Production', html: `
<p><i>The great machines wake.</i></p>
<p>From this year, every Industrialist lays cards into their Production Line at their Call. Read <b>The Production Line</b> again before you enter: what is laid is locked, and your time is limited.</p>` },
  6: { title: 'The Silent Procession', proc: true, html: `
<p><i>Before Year Six, the Port opens its doors to all.</i></p>
<p>We walk into the Port together, in silence, for two minutes. Look at every Production Line. Notes may be taken. Nothing is touched. Nothing is photographed.</p>
<p>From now on every Production Line is public: whoever stands in the Port may see its Sources only, but for its own Industrialist who may turn the cards for their considerations.</p>
<p>When everyone is ready at the door, I will start the Procession. When it ends, we return here and Year Six begins.</p>` },
  7: { title: 'Year Seven', html: `
<p><i>Three years remain.</i></p>
<p>Fortunes are made in the middle of the Decade, but so are mistakes. Guide your Industry through this time and honour your family.</p>` },
  8: { title: 'Year Eight', html: `
<p><i>The end is in sight.</i></p>
<p>Next year the conveyors run for the last time. Find your Iron Pact, or keep your fortune for yourself.</p>` },
  9: { title: 'The Last Year of the Conveyors', html: `
<p><i>Hear this, for it will not be said again.</i></p>
<p><b>Year Nine is the last year the conveyors run.</b> Ship, trade and make your deals now. After this year, nothing moves.</p>` },
  10: { title: 'The Final Year', html: `
<p><i>The tenth year of the Decade.</i></p>
<p>No Ship Through. No Dispatch. No new card. At your Call you lay your Year Ten Production Line card, and any additional scoring cards.</p>
<p>If the Industrial Wonder stands among you, it records its Sources with the Chairman at the end of its Call.</p>
<p>At this time, too, the Detective Agency will make their claims, in private, to the Chairman.</p>
<p>Then the count, and the Great Reveal.</p>` },
  reveal: { title: 'The Great Reveal', proc: true, html: `
<p><i>The Decade is over.</i></p>
<p>With a handshake, Iron Pacts are declared here, in the Chamber, before the Chairman, who records each one.</p>
<p>Then we walk into the Port once more, in silence, for two minutes: every Production Line lies face up. Look, and remember. Can you gauge the victor? Can you snigger at the lost? Can you see your own defeat?</p>
<p>When everyone is ready at the door, I will start the Procession. When it ends, we return for the Brass Torch.</p>` }
};

/* VIRTUAL PLAY (P9): the messages that differ. The Welcome is read before the Port opens, while the Devices wait. */
window.HERALD_TEXT_V = {
  welcome: { title: 'The Welcome', before: 'legend', html: `
<p><i>Rise, and be welcome.</i></p>
<p>Initiates of Brasshaven: tonight the great houses gather, and for ten years this city will be yours to build, to bargain over and to betray. There is no Chairman tonight: the Port keeps its own secrets and time, and your Device is your key.</p>
<p>When I start the Challenge, your Device will show your Warehouse and its number. <b>This number is your first secret.</b> Tell who you choose, or none; the wise keep it close, at least for a while.</p>
<p>Each year the Port clock calls you to the Iron Gate, by your number. When your Device calls you, move through the Gates alone, and <b>scan the pass at your own Warehouse</b>. Your Warehouse will open for you only, and only at your time. Your Device is your key.</p>
<p>First you will respond to your Landside, where new cards wait face down. <b>Ship Through</b> what you wish, and what you can, then <b>open your Warehouse with care</b> and <b>Dispatch</b> up to two cards. From Year Five you lay cards into your <b>Production Line</b> based on the needs of your Industry. At the end this is all that will be judged.</p>
<p>One law above all, and I will say it once: <b>Odd to Even and Even only to Odd. Never to thine own.</b> The Port will make the message clear.</p>
<p>As you leave, the Port issues you one <b>In-Hand card</b>. Your Device will store and reveal the card. Show what you like of it; your Device shows only the truth, but your intentions need not.</p>
<p>Watch the clock: in the last fifteen seconds of your Call the Port locks to issue your new In-Hand card. If you have not laid what the year requires, the <b>Port lays a random legal card for you</b>.</p>
<p><b>Keep your Devices energised.</b> The evening is long, so retain its charge in between your Calls if possible. When your Device fails, its Warehouse is not lost. Scan the Port clock’s code on another Device and follow the guidance of the clock and the Herald.</p>
<p>Before you lies everything you need. Refer to your Device for guidance<b>.</b> Read it. The Chamber does not keep secrets about the law; only about each other.</p>
<p><i>Watch your Device. I start the Challenge now.</i></p>` },
  1: { title: 'Year One', html: `
<p><i>Your Warehouses are yours.</i></p>
<p>Initiates, you know your numbers now. Guard them. You arrive at the Port empty-handed this year, but you will leave as Industrialists, with plans and plots.</p>
<p>Watch your Device. It will call you to the Iron Gate. When it does, go with haste. The Port does not hold time for you or your excuses.</p>
<p><i>The Port is open. Let the Decade begin.</i></p>` },
  2: { title: 'The Second Year', html: `
<p><i>A year has passed, and Brasshaven has learned your faces, but not your fate.</i></p>
<p>No one wears a number and each of you knows only your own. Watch who leaves for the Port, and when. The order of the Calls tells its own story.</p>
<p>Remember that a word in the Chamber costs nothing and is worth exactly that. An Industrialist need not remain truthful, but a found lie may derail your best plans.</p>
<p>Look to <b>The Trade Blocks</b>: somewhere in this Chamber an Iron Pact could be found. Somewhere, too, is your rival.</p>` },
  6: { title: 'The Silent Procession', proc: true, html: `
<p><i>Before Year Six, the Port shows its Production Lines to all.</i></p>
<p>Gather round the Port clock. For one minute, in silence, every Production Line is shown there, by its Sources, with its Warehouse number. Notes may be taken, but nothing is photographed. The lines, from now on, will be seen by all as they grow each year.</p>
<p>When everyone is ready, I will start the Procession. When it ends, Year Six begins.</p>` },
  9: { title: 'The Last Year of the Conveyors', html: `
<p><i>Hear this, for it will not be said again.</i></p>
<p><b>Year Nine is the last year the conveyors run.</b> Ship, trade and make your deals now. After this year, nothing moves.</p>` },
  10: { title: 'The Final Year', html: `
<p><i>The tenth year of the Decade.</i></p>
<p>No Ship Through. No Dispatch. No new card. At your Call you lay your Year Ten Production Line card, and any additional scoring cards.</p>
<p>If the Industrial Wonder stands among you, it sets its Production Line on its Device during its Call: which places count as their Source. If its time runs out first, every place not set as a Source is turned face up and counts by its face.</p>
<p>At this time, too, the Detective Agency will make their claims, in private, on its Device.</p>
<p>Then the Iron Pacts, the count, and the Great Reveal.</p>` },
  reveal: { title: 'The Great Reveal', proc: true, html: `
<p><i>The Decade is over.</i></p>
<p>With a handshake, Iron Pacts are declared here, in the Chamber. <b>A handshake is not enough to bind the Iron Pacts.</b> Your Devices must be updated and record the Iron Pact as it’s declared here, in the Chamber.</p>
<p>Then gather round once more, in silence, for one minute, and look at every Production Line. Look, and remember. Can you gauge the victor? Can you snigger at the lost? Can you see your own defeat?</p>
<p>When everyone is ready, I will start the Procession. When it ends, the Port counts every line, and we come to the Brass Torch.</p>` }
};
