# /bradfield-migration — Bradfield community conversation on migration

Standalone single-page microsite presenting the results of the Bradfield
community conversation on migration, run by the RadicalxChange Foundation with
Nicolette Boele MP, Federal Member for Bradfield (online conversation open from
2 to 23 November 2026; priority vote at a community session on 3 November
2026).

Like the other migration results pages, this page shares **nothing** with the
rest of the site: it does not extend `layouts/_base.njk`, and carries its own
`<style>`, inline `<script>`, header and footer, framed by the shared RxC
breadcrumb and footer bars (`.rxc-shell`). `index.njk` is raw HTML wrapped in
`{% raw %}`; the only Eleventy features used are the front matter and the
site-wide posthtml transform. Fonts come from Google Fonts: Bebas Neue for
headings, as on the MP's site, and Montserrat for text (the site's own
stand-in for its Avenir). The colours follow the MP's site: teal `#125b67`,
dark teal `#0a353c`, a pale grey-teal `#e1e9ea` and a coral accent `#fc6868`.
Coral only appears behind dark teal type (white on coral is too faint), and it
never marks a group or the change most voters opposed. The three groups use
gold, a fainter gold and violet, none of them the MP's colours. Groups 1 and 2
came out of the same Polis group, so they share the gold: Group 1 keeps
`#a97c0c` (`#bb8b1a` in dark mode), Group 2 has the fainter shade (`#dbac4e`,
lighter on white; `#7c5a02`, deeper on the dark card), and Group 3 keeps the
violet. All three pass the dataviz palette check against the map card in both
modes, across all pairs; Group 2's contrast with the card is under 3:1, so
every group is also named in words wherever its colour appears. The page has
light and dark modes.

Its link-preview image is `src/site/assets/bradfield-migration-og.png`
(1200×630, referenced by the `og:image` and `twitter:image` tags). It was
rendered from the page's own fonts and copy: the boxed headline, "435 people
took part", and two of the statements all three groups agreed with
(statements 100 and 136). If the headline, the turnout or those statements change, regenerate
it.

## Unlisted

- The page carries `<meta name="robots" content="noindex">` and
  `eleventyExcludeFromCollections: true`, which keeps it out of the sitemap.
- It is not linked from /projects, the home page or anywhere else.
- The status line reads "Completed, November 2026", with a dark dot: the
  conversation closed on 23 November.
- The Acknowledgement of Country in the footer is in the office's own words.
  The credit line and the "What happens next" line wait for the office's
  confirmation.

## What is counted

- **Statements:** only the 339 statements people could vote on: 36 starter
  statements and 303 written by people taking part. 230 others were held back
  by the moderators before anyone else voted on them; they are not counted or
  shown.
- **People:** the 435 people who voted on at least one of those statements,
  casting 37,913 votes. Polis's own count (438) also includes 3 accounts whose
  only votes were on their own held-back statements. The starter account never
  voted.
- **Groups:** three, numbered left to right along the map. Polis finds two
  groups; inside its larger one, people split clearly on several questions (see
  "How we found three groups"), so the page shows that group as two: Group 1
  "Migration works" (222 people), Group 2 "Works, but slower" (66) and Group 3 "Fewer,
  chosen more carefully" (66, Polis's smaller group). As on the other migration
  results pages, someone whose every vote was a pass is not placed in a group.
  81 people are not in a group: 73 voted on too few statements for Polis to
  place them, and 8 whom Polis placed (2 in its larger group, 6 in its smaller)
  never agreed or disagreed with any statement.
- **Who stays in the groups:** 8 people voted on enough statements for Polis
  to place them but cast nothing but passes. They count as taking part, but a
  pass doesn't show where someone stands, so they are in no group (Polis places
  them because it reads a pass as halfway between agree and disagree). 5 more
  cast only passes, on 1 to 6 statements, too few for Polis to place them. People who passed on most statements but agreed
  or disagreed with at least one stay in their Polis groups: 6 grouped people
  passed on at least 9 in 10 of the statements they voted on (4 in Group 3,
  2 in Group 2), and their passes lower their group's figures; the notes say so
  and give an example. One person wrote 26 statements (8 of them open for
  voting) in one sitting and voted only on their own; they are in Group 2. Eight people's only vote was the
  agreement Polis records when someone adds a statement; they count as taking
  part but are not in a group.
- **Percentages:** the share of a group who agreed, out of those in the group
  who voted on the statement (passes count as votes), with halves rounded up
  (92.5% shows as 93%). Where fewer than 20 in a group voted, the page shows how
  many, on the priority cards too. The 7-in-10 bar applies before rounding, so a
  statement shown at 70% can still fall just short.
- **Shared statements:** at least 70% agreement in all three groups, with at
  least 10 voters in each: 15 statements, all listed in the fold under the
  pairs. Group 2 voted on fewer of the later statements, so many fall below its
  10-voter floor. Each of the five pairs is titled by what all three groups
  back, and its halves are labelled "They disagree on" and "But all three
  back", so the card reads as one sentence. A "They disagree on" statement has
  10+ voters in each group, a 30-point spread and a majority on one side.
- **Statements where the groups took opposite sides:** at least one group's
  majority agreed and another group's majority disagreed (a group needs 8 or
  more voters on a statement to take a side): 82 statements. The hover cards
  count each person's votes on these.
- **Group names:** from the names ladder the migration results pages share,
  so a name means the same position on each of them.
- **Group cards:** one per group, one under another, after the map. Groups 1
  and 3 ("What sets them apart") show statements most of the group agreed with
  and far fewer of both other groups did (35% or less), ranked by the gap to
  the nearer group, with every group's share, one per line. Group 1's card
  shows three. Only two statements set Group 3 apart from both others, so its
  card shows those two, side by side. Group 2's card, "Where they stand", has a
  column for each neighbour it sides with (two statements each, 60%+ in both,
  the other group 35% or less) and, across both, a statement it backs more
  than both other groups, by at least 15 points on 20+ voters (statement 129).
  No writer has more than two of the statements picked for the page (cards,
  pairs and priority echoes). Each card's size is the nearest simple
  fraction: 3 in 5, 1 in 5 and 1 in 5. RadicalxChange chose the statements;
  the page's notes say so.
- **Priority vote:** ballots that used fewer than 10 credits are set aside
  (there were none), names are matched ignoring capitals and spacing, and
  where someone voted more than once their last ballot counts: 49 voters. The
  voting site stores no times, but its database records the order ballots
  arrived in, which shows each person's last ballot; that order was read
  without copying any names. Net votes are votes for minus votes against. The
  chart shared after the session shows 51 voters because it matches names
  exactly and keeps each person's fullest ballot; the top four are the same
  either way, in the same order. Each of the top six cards leads with its net votes,
  since they set the order, with one bar on a shared scale (the top change is
  full width) and the backers and opposers as a small line under it. The
  clear-no card shows its net alone, and the other six in the fold lead with
  their nets. The line above them counts the top six whose matching statement
most people in every group agreed with (two). A card says "The groups split on
this one" only where two groups are 30+ points apart, on opposite sides of 50%
agreeing, with 10+ voters in each. The matching conversation statements are close in meaning, not
  identical in wording; the employer ban has no close match, so its card shows
  none.

## The map

The map is one row along the main divide: the first principal component of
the vote matrix, computed the way Polis does (centred on each statement's
mean, missing votes left at the mean, and each person's projection scaled up
by how few statements they voted on). Recomputed two-way groups agree with
Polis's for 318 of 354 people; the people they differ on sit nearest the
border, inside Polis's larger group. Near that border, Group 2's and Group 3's
dots mix, because Polis places people using more than this one line.

The dots are drawn as rounded heaps: each dot drops near its true place on the
line and settles in the lowest free spot nearby, paying for every step it
moves sideways (a spot's cost is its height plus 0.9 times its shift). No dot
rolls across the cut where Group 2 begins (`DATA.cut`, not drawn), so the two
golds don't mix. Left of the cut the dots drop from it outwards and may roll up
to three dot widths back towards it but only 1.25 further out; right of it they
drop left to right with the same reach. So crowded stretches pile up like sand
rather than standing in columns, and nothing walls up against the cut. Each
group's name, colour dot and count sit over its own heap, all on one line and
kept apart: the name with its dot, and "Group k · N people" under it. Where
the three can't fit side by side, they fall back to "Group k" over "N people";
on maps under 640px wide they show "Group k" only.
Maps under 640px wide use smaller dots and let them roll up to six dot widths
at 0.6, so phone piles are less steep.

## How we found three groups

Polis finds the main divide: two groups. Inside its larger group, people split
clearly on several questions, so the page shows that group as two, Groups 1
and 2, which makes three. The split is found the way the stance analysis looks
for stances: going along Polis's larger group from the border, cuts are tried
every 1% from 20% to 80% of the group, and the cut is placed where the most
statements flip (at least 65% agreeing on one side and at most 35% on the
other, at least 10 voters a side, and z of at least 3.3). That gives 66 people
(Group 2) and 26 statements; Group 2 voted on a median of 35 statements and
Group 1 on 79. A permutation test puts the members of Polis's larger group in
1,000 random orders (fixed seed) and runs the same search on each: no order
finds more than 2 such statements, and 668 of the 1,000 find none. Earlier
versions of the page showed this as a closer look inside one group, with a
dashed line, a bracket and a key; they are gone.

Inside Group 3 the same search does find a split, but all 4 people in Group 3
who passed on at least 9 in 10 of their statements sit near the border, and
the test counts a pass as not agreeing. Without them, only three statements
split the group, too few to show it as two groups. The page's notes give every
figure.

## Unlikely allies

A test for unlikely allies across the groups pairs the statements all three
groups split on at similar rates (10+ voters and 30% to 70% agreeing in each
group, within 15 points), and asks whether the same people back both, allowing
for people who agree with most things (a Mantel-Haenszel odds ratio across five
strata of people's overall agreement; a pair passes with an odds ratio of at
least 4, z of at least 3.3, 10+ backers, and 8+ backers in each of at least two
groups). With three groups, 6 statements qualify, and the only pairs that pass
say one thing in different words (social cohesion mattering more than
migration numbers: statements 76, 227 and 235). None holds up as an alliance,
so the page has no allies section, and the notes say so in one line.

## Hover cards

Hover-card examples follow the rule used on every Teals results page, applied
across three groups. Each person's card shows up to three of their votes: one
for each group they voted like. The candidates are the 82 statements where
the groups took opposite sides, limited to those the person voted on the same
way as that group. The card prefers, in order: a statement the person agreed
with over one they disagreed with; the one that group most widely shared (the
share of the group on its side, as a 95% Wilson lower bound, so small samples
count for less); the one more of that group voted on; then the lower statement
number. A statement picked for two groups is shown once ("Like Group 2 and
Group 3"). The card also shows, as three rows with bars, how often the person
voted like each group; a vote can match two groups. Nothing is chosen or removed by hand. The page's notes
say this in plain words.

`DATA` (the map rows and hover texts, in the `page-data` script tag),
the `SHARED` list and the priority vote (`QV`, `VOTERS` and the clear-no card)
are generated from the export and the ballot file; everything else is edited in
the page directly. The scripts and the frozen export live outside the
repository. Every figure, quote and hover-card value is checked against the
export before each push.

## Where would you sit?

A "Where would you sit?" button in the map card's top row lets a reader
answer ten statements from the conversation and see where they would sit on
the map. It all runs in the reader's browser: the block makes no network
requests and stores nothing (no cookies, local storage or analytics events),
and the result says so.

- **How it works.** The button, solid like the hero's first button (it
  turns light on the dark card in dark mode), takes the place of the old
  "Show me someone" button, which is gone with its code and the row under
  the map that held it; the touch hint now reads "Tap a dot to see how that
  person voted." (hovering or tapping a dot still shows that person's card).
  The button opens a strip between the button row and the map that asks the
  statements one at a time: a count ("3 of 10"), the statement in quotes,
  Agree, Disagree and Pass, and Back. The strip keeps the height of the
  longest statement, so the map stays put, and on opening the page scrolls
  only as far as it takes to show the strip and the map together. After six
  agree-or-disagree answers the reader's dot appears on the map with its
  band, and it moves with each answer after that; a line beside the buttons
  says where it is. After the last statement the strip shows one line naming
  the group ("You’d be closest to Group 2: Works, but slower.", or "You’re
  between …" near a border), the common-ground line, "Start again" and the
  privacy line. A reader who reaches the end with fewer than six agrees or
  disagrees is told so and can go back. The dot shows only while the strip
  is open. On phones the strip sits above the map too, with the three answer
  buttons sharing the full width. The dot and its band are coral, the
  page's accent, which marks no group.
- **Room.** At 1728×966 with 20px text the card grows by 159px when the
  strip opens (194px at 1180 and 1024 wide, 136px with 16px text) and the
  open card fits the screen at every size checked: 1728×966, 1536×730,
  1440×790, 1366×650, 1280×720, 1180×820 and 1024×700 with 16px and 20px
  text, and a 375px phone (the card grows from 430px to 729px of 812px).
  The hero is unchanged.
- **Statements.** Ten, in this order: 103, 22, 3, 132, 214, 18, 0, 14, 1,
  12. Seven are starter statements, which every migration conversation
  shares; 103, 132 and 214 were written by people in Bradfield. 103 is the
  statement the circle at the top cites, so it comes first; 12 comes last.
  At least 70% of every group agreed with both, with 10 or more voters in
  each. 132 and 214 sit on either side of the main divide, and 22 and 18
  are among the statements that separate Group 2 from Group 1. The texts
  are word for word from the export, with apostrophes curled.
- **Common ground in the result.** If the reader agreed with statement 103,
  the result names the page's main finding in the words of the circle at
  the top: "Like more than 7 in 10 people in every group, you want housing
  and infrastructure to keep pace with population." (More than 7 in 10
  agreed with it in each group, with 20 or more voters in each.) A reader
  who disagreed with it or passed gets no line.
- **Placement.** A straight-line fit of each person's place on the map's
  line (`DATA.people` x) on their answers to the ten: agree +1, pass 0,
  disagree −1, and a statement they didn't vote on takes its average. It is
  fitted on all 354 people in a group, lightly ridged (λ = 1, intercept not
  penalised). A reader's position is the intercept plus each weight times
  their answer (the average for a statement not answered yet), kept between
  0 and 1. Everything the block needs is in
  `<script type="application/json" id="wwys-data">`: the statements, the
  intercept, weights and averages, the boundaries, the margin, the band, the
  minimum number of answers, the group names and descriptions (the same as
  the hero labels), and the common-ground line with its statement
  (`common`).
- **Groups.** The position is read against two boundaries on the map's
  line: 0.377 (`DATA.cut`, where Group 1 ends) and 0.5437 between Groups 2
  and 3. Those two groups overlap on the map, so their boundary sits where
  the smaller of their shares on their own side is largest: 55 of Group 2's
  66 people sit left of it and 59 of Group 3's 66 right of it. Within 0.06
  of a boundary the result names both groups.
- **Minimum.** Six agree-or-disagree answers; passes don't count towards it.
- **Accuracy.** Tested by leaving each person out in turn, refitting on
  everyone else and placing them from their own answers. Of the 112 people
  who agreed or disagreed with at least six of the ten, 98 (88%) landed in
  their own group: 60 of 70 in Group 1, 8 of 9 in Group 2 and 30 of 33 in
  Group 3. Group 2 voted on fewer statements, so only 9 of its people
  answered six of these, and its figure rests on them. 21 of the 112 were
  within 0.06 of a boundary, and for all 21 their own group was one of the
  two named; of the other 91, 85 got their own group. The notes quote the
  88%.
- **Choosing the statements.** Sets that follow the main divide most
  closely put only half to two thirds of Group 2's people in Group 2,
  because Group 2's stretch of the line is narrow and overlaps Group 3. This
  set places Group 2 better at some cost in precision on the line (a typical
  error of 0.10 of the line, against 0.08).
- **The band.** The shaded band around the reader's dot is ±0.123 on the
  line, the 80th percentile of the leave-one-out error.
- **Drawing.** Each time the map script lays out the map, it calls every
  function in `window.__mapHooks` with the layout (`window.__mapLayout`: the
  line's ends and vertical position, the scale, the dot radius and the font
  size), so the reader's dot follows resizes. The band sits behind the axis
  and the dots, so they keep their colours. "You" goes under the dot unless
  it would touch an axis label, and then above it, with a halo in the card
  colour.
- **Keyboard and screen readers.** The opening button is a native button
  with `aria-expanded`. Each answer moves focus to the next statement, which
  screen readers read; the answers are native buttons (`aria-pressed` shows
  an earlier answer after Back), labelled by the statement. Progress ("3 of
  10") and the dot's place are announced with `aria-live`, and the result,
  which also says in words where the dot is, takes focus when it appears.
  "Start again" clears the answers and moves focus to the first statement.
- **Updating.** If the groups, the map or the export change, refit and rerun
  the leave-one-out test, then update the JSON and the notes' figure
  together.

## Layout

The page width is in rem (`.wrap{max-width:77.5rem}`), and the hero has the
same layout as on the other migration results pages.

- No quote cards and no at-a-glance row: the hero's right side has one label
  per group (its number and size, its name and a one-line description in
  plain words from statements most of the group agreed with), each linking
  down to its card (`#group-1` to `#group-3`). Each link sits in its own list
  item; the circle is a separate link whose words are in its label for screen
  readers. The labels are white in both modes, so their small text keeps a
  fixed dark grey. The descriptions rest on
  statements 8 and 22 (Group 1), 30 and 3 (Group 2), and 3 and 177 (Group 3).
  The turnout line adds how many are in a group: "· 354 in a group".
- The circle reads "More than 7 in 10 in all three groups want housing and
  infrastructure to keep pace with population". It cites statement 103
  (governments planning housing and infrastructure for population growth
  before shortages emerge), which at least 73% of each group agreed with, on
  22 or more voters in each; statement 100 says much the same, but its Group 2
  figure rests on 20 people, and the first pair already shows it. It sits
  against the labels on the right and links to the
  agreement section (`#agree`). Its ring is in bands: Group 1's colour on top,
  Group 2's at the sides and Group 3's underneath. On phones it follows the
  labels, centred. It never covers the labels' text.
- The circle's number is set at 2.1rem and its lines at a 1.1 line height, so
  every line stays well inside the coral disc at 16px and 20px text.
- With 16px and 20px text the buttons, the turnout line, the labels and the
  circle all fit the first screen at 1728×966, 1536×730, 1440×790, 1366×650,
  1280×720, 1180×820 and 1024×700.
- Under the headline, an intro in its own paragraph, styled like the finding
  sentence that follows it: "Multiculturalism is central to Australia’s story,
  identity and future. As debate over migration levels and settings continues,
  this process offers a more nuanced, participatory way for communities to
  give feedback on immigration policy."
- The hero sentence runs the full width of its column.
- The headline is three set lines ("Bradfield wants" / "homes and services
  planned" / "for migration"), the middle one boxed in teal like the labels on
  the MP's site. The longest line, box included, is 10.05em wide in Bebas Neue,
  so its column fit is 9.8cqi (`--h1-fit` on `.hero-text`) and it never
  wraps.
- The hero's sizes and spacing follow the hero standard shared by every
  migration results page, the block at the end of the page's style. Text
  sizes and gaps follow the window height (the headline is
  `min(9.8cqi, 7.9vh, 4.2rem)`), so short windows get slightly smaller text
  instead of losing the buttons. On wide layouts the hero fills the first
  screen with its content centred, and the buttons stay on one row from
  1024px wide, stepping down in size as the text column narrows (in narrower
  windows they can wrap to two rows). On phones they stack at full width.
  The page sets only the headline's column fit; the fonts, colours, the
  buttons' shape and the headline's box are its own.
- The map's height follows the highest pile, so it grows on narrow screens,
  where the dots are larger relative to the width.

Check any hero change at 1728×966 with a 20px default text size, 1440×790,
1366×650, 1536×730, 1280×720, 1180×820 and 1024×700 (16px and 20px text)
and a 375px phone: the buttons, the labels and the circle stay on the first
screen, the buttons sit on one row (stacked at full width on phones), no
line of a label falls under the circle, and the labels don't overlap.

The page runs: hero, groups (the map, then the cards, then the caveat),
agreement (its fold shows each statement's three shares on one track),
priorities, how this worked with the notes, and what happens next.

This file is excluded from the build via `.eleventyignore`.
