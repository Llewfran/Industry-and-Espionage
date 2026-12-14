/* The Herald's messages: one before each year, and one after Year Ten.
   DRAFTS (14 Dec 2026), to be rewritten with the designer. The Herald does not teach the rules:
   the Herald points the Chamber to the Player Aids, marks what matters this year, and gives the tale its voice.
   Each entry: title, the html to read aloud (plain <p>, <b>, <i>), and proc: true when the Silent Procession follows the reading. */
window.HERALD_TEXT = {
  1: { title: 'The Welcome', html: `
<p><i>Rise, and be welcome.</i></p>
<p>Industrialists of Brasshaven: tonight the great houses gather, and for ten years this city will be yours to build, to bargain over and to betray.</p>
<p>Each of you holds a Warehouse, and each of you hides an Industry. Tell no one which. Your number, too, is a secret: guard it.</p>
<p>Before you lies everything you need. <b>Start Here · How to Play</b> is on top, and every other Player Aid is on the table and on your phone. Read them. The Chamber does not keep secrets about the law; only about each other.</p>
<p>One law above all, and I will say it once: <b>the conveyors run between Odd and Even.</b> Odd ships only to Even, Even only to Odd, and no one ships to their own Warehouse.</p>
<p>Watch your phone. It will call you to the Iron Gate. When it does, go.</p>
<p><i>The Port is open. Let the Decade begin.</i></p>` },
  2: { title: 'The Honour of the Pin', html: `
<p><i>A year has passed, and Brasshaven has learned your faces.</i></p>
<p>Now wear your number. Your Pin shows the whole Chamber who may ship to whom: there is no hiding Odd from Even any longer.</p>
<p>Remember that a word in the Chamber costs nothing, and is worth exactly that. An Industrialist need not tell the truth. A lie found out may cost dearly.</p>
<p>Look to <b>The Trade Blocks</b>: somewhere in this room is your natural partner. Somewhere, too, is your rival.</p>` },
  3: { title: 'The Warning', html: `
<p><i>The foundations are being poured.</i></p>
<p>In two years the Production Lines begin. What you hold then is what you will build with. Look again at your <b>Essentials</b> in The Industries: an Industry missing even one scores nothing.</p>` },
  4: { title: 'Year Four', html: `
<p><i>The city grows restless.</i></p>
<p>Next year the first card goes into your Production Line. Make ready.</p>` },
  5: { title: 'The Year of Production', html: `
<p><i>The great machines wake.</i></p>
<p>From this year, every Industrialist lays a card into their Production Line at their Call. Read <b>The Production Line</b> again before your turn: what is laid is laid.</p>` },
  6: { title: 'The Silent Procession', proc: true, html: `
<p><i>Before Year Six, the Port opens its doors to all.</i></p>
<p>We walk into the Port together, in silence, for two minutes. Look at every Production Line. Notes may be taken. Nothing is touched. No photographs.</p>
<p>From now on every Production Line is public: whoever stands in the Port may look.</p>
<p>When everyone is ready at the door, I will start the Procession. When it ends, we return here and Year Six begins.</p>` },
  7: { title: 'Year Seven', html: `
<p><i>Three years remain.</i></p>
<p>Fortunes are made in the middle of the Decade, and lost there too.</p>` },
  8: { title: 'Year Eight', html: `
<p><i>The end is in sight.</i></p>
<p>Next year the conveyors run for the last time. Find your partner, if you have one.</p>` },
  9: { title: 'The Last Year of the Conveyors', html: `
<p><i>Hear this, for it will not be said again.</i></p>
<p><b>Year Nine is the last year the conveyors run.</b> Ship, trade and make your deals now. After this year, nothing moves.</p>
<p>If the Industrial Wonder stands among you, it records its Sources with the Chairman at the end of its Call.</p>` },
  10: { title: 'The Final Year', html: `
<p><i>The tenth year of the Decade.</i></p>
<p>No Ship Through. No Dispatch. No new card. At your Call you lay your Year Ten Production Line card, and any additional scoring cards.</p>
<p>Then the count, and the Great Reveal.</p>` },
  reveal: { title: 'The Great Reveal', proc: true, html: `
<p><i>The Decade is over.</i></p>
<p>Iron Pacts are declared here, in the Chamber, with one handshake each.</p>
<p>Then we walk into the Port once more, in silence, for two minutes: every Production Line lies face up. Look, and remember.</p>
<p>When everyone is ready at the door, I will start the Procession. When it ends, we return for the Brass Torch.</p>` }
};
