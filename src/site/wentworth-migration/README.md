# /wentworth-migration — Wentworth community conversation on migration

Standalone single-page microsite presenting the **final** results of the
Wentworth community conversation on migration, run by the RadicalxChange
Foundation with Allegra Spender MP, Federal Member for Wentworth (online
conversation from 2 November to 3 December 2026; priority vote at a community
session on 2 November 2026).

Like the other migration results pages, this page shares **nothing** with the
rest of the site: it does not extend `layouts/_base.njk`, and carries its own
`<style>`, inline `<script>`, header and footer, framed by the shared RxC
breadcrumb and footer bars (`.rxc-shell`). `index.njk` is raw HTML wrapped in
`{% raw %}`; the only Eleventy features used are the front matter and the
site-wide posthtml transform. Fonts come from Google Fonts: Lora for headings
and Figtree for text, as on the MP's site. The colours follow the MP's site:
the logo teal `#25C8CF` for the hero and the closing section, near-black
`#1D1F2D` for type, the stickers and the clear-no card, the rose `#BF0059` for
the boxed headline line and the main buttons, and the dark teal `#0E788F` for
the section listing where the groups agree. The four groups use one hue for
each of Polis's two groups, with a lighter shade for the part nearest the
border: gold and a lighter gold, a lighter violet and violet. None of them is
the MP's colours, and they pass the palette checks for colour-blind and
full-colour readers in light and dark mode. No red marks a group or the change
most voters opposed. The page has light and dark modes; the hero and the closing section
keep their teal in both, and the hero's white group labels keep their
light-mode text.

Its link-preview image is `src/site/assets/wentworth-migration-og.png`
(1200×630, referenced by the `og:image` and `twitter:image` tags). It was
rendered from the page's own fonts and copy: the boxed headline, a line saying
what the page is and when the conversation ran, the four groups with their
sizes, and the circle's figure. It carries no head count. If the headline, the
groups or the circle change, regenerate it.

## Final results

- The figures come from the final Polis export of 2026-12-06T14:49:16Z (7
  December 2026, 1:49am AEDT). The last vote was cast on 3 December 2026. Polis
  still lists the conversation as open, so the page's dates end on the last
  vote's day, and the status line reads "Completed, December 2026".
- The page carries `<meta name="robots" content="noindex">` and
  `eleventyExcludeFromCollections: true`, which keeps it out of the sitemap.
- It is not linked from /projects, the home page or anywhere else.
- The footer carries the Acknowledgement of Country. The credit line and the
  "What happens next" line wait for the office's confirmation.

## What is counted

- **Statements:** only the 242 statements people could vote on: 36 starter
  statements and 206 written by people taking part. The moderators held back
  162 others, and 37 more were waiting for review; no one but their authors
  voted on them, and they are not counted or shown.
- **People:** the 258 people who voted on at least one of those statements,
  casting 19,775 votes. Polis's own count is 259: it also counts one person
  whose only vote was on a statement the moderators held back. The starter
  account never voted.
- **Groups (97 / 68 / 25 / 29):** Polis found two groups, of 165 and 54
  people. Inside each, the stance test below finds a clear split, so the page
  shows four groups, numbered left to right along the map: Group 1 "Migration
  works" (97), Group 2 "Works, with firmer rules" (68), Group 3 "Fewer, but
  flexible" (25) and Group 4 "Fewer, chosen more carefully" (29). Groups 1, 3
  and 4 take the names used on every migration results page, each meaning the
  same position. Group 2 fits none of them (most of it values what migration
  has brought, but fewer than 3 in 4 say it keeps their community going, and
  only a third feel too many have come too quickly), so it has a name of its
  own. Each group's one-line description in the hero comes from its own
  defining statements. 39 people are not in a group: they voted on too few
  statements (1 to 6) for Polis to place them. Two of them only passed, and
  seven people's only votes were the agreements Polis records when someone adds
  a statement. Nobody Polis placed only passed, so the rule that leaves such
  people out of the groups changes nothing here, and nobody in a group passed
  on 9 in 10 or more of their votes.
- **Percentages:** the share of a group who agreed, out of those in the group
  who voted on the statement (passes count as votes). Where fewer than 20 in a
  group voted, the page shows how many. Shown percentages round halves up, and
  the 7-in-10 bar for shared statements is applied before rounding.
- **Statements all four groups agreed with:** at least 70% agreement in each
  of the four groups, with at least 10 voters in each: 10 statements, all
  listed in the fold under the pairs. (With Polis's two groups it would be
  23.) Each of the five pairs is titled by what all four groups back, and its
  halves are labelled "They disagree on" and "But all four back". The circle's
  figure uses statement 57, the one with the highest lowest share (94% / 89% /
  100% / 90%; Group 3's figure is of 19 voters).
- **Statements where the groups took opposite sides:** one group's majority
  agreed and another's majority disagreed, with at least 8 voters in each of
  those groups: 65 statements. The hover cards count each person's votes on
  these.
- **Group cards:** Group 1's shows three statements most of the group agreed
  with, where every other group's share was at least 30 points lower (with at
  least 10 voters in each group). Only one statement sets Group 4 that far
  apart, so its card shows the top three by the lead over every other group,
  each at least 20 points, and the notes say so. No statement sets Group 2 or
  Group 3 that far apart, so each card shows two statements where the group
  sides with the group to its left, two where it sides with the group to its
  right, and one it backed more than any other group (on 20+ voters in that
  group). No statement is on two cards. Side by side, the two columns share
  their rows (CSS subgrid), so the boxes line up even when only one column's
  heading wraps. RadicalxChange chose
  the statements: statements about what each group wants, including what it
  values. The page's notes say so.
- **Priority vote:** 63 ballots using 5,811 credits. Ballots that used fewer
  than 10 credits are set aside (two, both empty), names are matched ignoring
  capitals and spacing, and where someone voted more than once their last
  ballot counts: 54 voters. The voting site stores no times, but its database
  records the order ballots arrived in, which shows each person's last ballot;
  that order was read without copying any names. Net votes are votes for minus
  votes against; no two of the top six have the same net. The chart shared
  after the session also shows 54 voters but keeps each person's fullest
  ballot, so some totals differ by up to 9 votes and the ten-year plan ties
  with the employer ban at +143; the same six changes come top either way. The
  matching conversation statements are the starter statements written on the
  same ideas, and for faster removals a resident's statement about removing
  people whose asylum claims and appeals have failed; close in meaning but not
  identical in wording. A card says "The groups split on this one" only when
  two groups are 30+ points apart, on opposite sides of 50% agreeing, with 10+
  voters in each; where the lower group had at least as many agreeing as
  disagreeing, it says that group was divided. Where any group has fewer than
  10 voters on the matching statement, the card makes neither claim and says
  that few people in that group voted on it (the removals card, where 2 people
  in Group 3 voted). The employer ban has no close match (the statement
  about sponsored workers changing employers belongs to a different change),
  so its card says so.

## The map

The map is one row along the main divide: the first principal component of
the vote matrix, computed the way Polis does (centred on each statement's
mean, missing votes left at the mean, and each person's projection scaled up
by how few statements they voted on). It explains 19% of the variation in the
votes, against 5% for the next dimension. Recomputed two-way groups agree with
Polis's for 203 of 219 people. Near the border, where Groups 2 and 3 meet, the
groups' dots mix, because Polis places people using more than this one line.

The dots are drawn as rounded heaps: each dot drops near its true place on the
line and settles in the lowest free spot within a few dot widths, paying for
every step it moves sideways, so crowded stretches pile up like sand rather
than standing in columns. Nothing stops a dot at the stance test's two cuts,
so the heaps run on smoothly from one group to the next, and a dot near a cut
can settle just past it; its colour still shows its group. With 219 people in
the groups, the dots are drawn at 5.2px (2.9px in the phone layout).

## How the four groups were found

The stance test used on every page looks inside each of Polis's groups for a
point along the line where answers flip: cuts every 1% from 20% to 80% of the
group, at least 15 people a side, and a statement flips when at least 65%
agree on one side and at most 35% on the other, with at least 10 voters a side
and z of at least 3.3. Both of Polis's groups split:

- **The larger group (165):** the 97 people at the far end (Group 1) part ways
  with the other 68 (Group 2) on six statements (74, 209, 200, 91, 157 and
  153), with at least 12 voters on each side of every one. In 1,000 random
  orders of the group's members (a permutation test, seeded so it can be
  rerun), the same search never found more than two such statements, and in
  710 of the orders it found none. Without the six people in the group who
  passed on at least half their votes, five of the six statements still split
  it. Group 2 passed on 37% of its votes on these statements, so counting only
  people who agreed or disagreed, one of the six (153) still meets the bar.
- **The smaller group (54):** the 29 people at the far end (Group 4) part ways
  with the other 25 (Group 3) on nine statements (82, 24, 123, 2, 97, 105, 94,
  30 and 16), with at least 15 voters on each side of every one. Random orders
  never found more than four, and in 793 of 1,000 found none. Without the four
  people who passed on at least half their votes, eight of the nine still
  split it; counting only people who agreed or disagreed, five of the nine do.

The page's notes give each statement's figures and say all of this in plain
words.

The test for unlikely allies, applied across the four groups (statements with
at least 10 voters and 30% to 70% agreeing in each group; only people who
agreed or disagreed with both statements in each pair; a Mantel-Haenszel odds
ratio across five strata of people's overall agreement, counting every vote)
finds no pair that passes, and none that comes close, so the page has no allies
section, and the notes say so in one line.

## Hover cards

Hover-card examples follow the rule used on every results page, across the
four groups. The candidates are the 65 statements where the groups took
opposite sides. For each group a person voted like, the card can show one
statement the person voted on the same way as that group, preferring, in
order: a statement the person agreed with over one they disagreed with; the
one that group most widely shared (the share of the group on its side, as a
95% Wilson lower bound, so small samples count for less); the one more of that
group voted on; then the lower statement number. A statement picked for two
groups is shown once. Nothing is chosen or removed by hand. The page's notes
say this in plain words.

`DATA` (the map rows and hover texts, in the `page-data` script tag), the
content below the map (the pairs, the shared list and the priority vote, in
`PAIRS`, `SHARED` and `QV`) and every figure in the text (each element marked
`data-k`) are generated from the export and the ballot file; the wording
around them is edited in the page directly. The group names and the hero
labels' lines are set in one place in the generator. The scripts and the
frozen export live outside the repository. Every figure, quote and hover-card
value is checked against the export before each push.

## Where would you sit? (December 2026)

A "Where would you sit?" button in the map card's top row lets a reader
answer twelve statements from the conversation and see where they would sit on
the map. It works as on the Curtin page. It all runs in the reader's browser:
the block makes no network requests and stores nothing (no cookies, local
storage or analytics events), and the result says so.

- **How it works.** The button, solid, replaces the "Show me someone" button
  that sat under the map, which is gone with its code; the touch hint now
  reads "Tap a dot to see how that person voted." (hovering or tapping a dot
  still shows that person's card). The button opens a strip between the button
  row and the map that asks the statements one at a time: a count ("3 of 12"),
  the statement in quotes, the three answers (Agree, Disagree and Pass) and
  Back. The strip keeps the height of the longest statement and of the longest
  line beside the buttons, so the map stays put, and on opening the page
  scrolls only as far as it takes to show the strip and the map together (at
  1728×966 with 20px text the card grows by 159px and fits). After six
  agree-or-disagree answers the reader's dot appears on the map with its band,
  and it moves with each answer after that; a line beside the buttons says
  where it is. After the last statement the strip shows one line naming the
  group ("You’d be closest to Group 2: Works, with firmer rules.", or "You’re
  between …" near a border), the common-ground line, "Start again" and the
  privacy line. A reader who reaches the end with fewer than six agrees or
  disagrees is told so and can go back. The dot shows only while the strip is
  open. On phones the strip sits above the map too, with the three answer
  buttons sharing the full width. The reader's dot and band are in the hero's
  cyan, and the strip is a pale cyan (the page's own tint is close to white).
- **Statements.** Twelve, in this order: 57, 8, 25, 157, 88, 34, 30, 10, 24,
  22, 15, 12. Nine are starter statements, which every migration conversation
  shares; 57, 157 and 88 were written by people in Wentworth. 57 is the
  circle's statement; 157 and 88 sit on opposite sides of the main divide.
  Most of every group agreed with 57 and 12 (70% or more in each, with 10 or
  more voters in each), so they come first and last. The texts are word for
  word from the export, as elsewhere on the page.
- **Common ground in the result.** If the reader agreed with statement 57,
  the result names the page's main finding in the words of the circle at the
  top: "Like more than 4 in 5 people in every group, you want state and
  federal plans to line up." More than 4 in 5 agreed with it in each group:
  58 of 62 voters in Group 1, 32 of 36 in Group 2, 19 of 19 in Group 3 and 19
  of 21 in Group 4. A reader who disagreed with it or passed gets no line.
  The line is built from the circle, so it follows a change there.
- **Placement.** A straight-line fit of each person's place on the map's
  line (`DATA.people` x) on their answers to the twelve: agree +1, pass 0,
  disagree −1, and a statement they didn't vote on takes its average. It is
  fitted on all 219 people in a group, lightly ridged (λ = 1, intercept not
  penalised). A reader's position is the intercept plus each weight times
  their answer (the average for a statement not answered yet), kept between
  0 and 1. Everything the block needs is in
  `<script type="application/json" id="wwys-data">`: the statements, the
  intercept, weights and averages, the borders, the margin, the band, the
  minimum number of answers, the group names and descriptions (the same as
  the hero labels) and the common-ground line with its statement (`common`).
- **Groups.** The position is read against the borders between the groups on
  the map: the two cuts, 0.2664 and 0.5778 (`DATA.cuts`), and 0.4328 between
  Groups 2 and 3. Groups 2 and 3 overlap a little on the line, so that border
  is the point that puts the fewest people on the wrong side: midway between
  the last Group 2 dot but one and the first Group 3 dot, with one Group 2
  person further right, among Group 3's dots. Within 0.05 of a border the
  result names both groups.
- **Minimum.** Six agree-or-disagree answers; passes don't count towards it.
- **Accuracy.** Tested by leaving each person out in turn, refitting on
  everyone else and placing them from their own answers. Of the 126 people
  who agreed or disagreed with at least six of the twelve, 110 (87%) landed
  in their own group: 56 of 61 in Group 1, 23 of 29 in Group 2, 13 of 17 in
  Group 3 and 18 of 19 in Group 4. 53 of the 126 were within 0.05 of a
  border, and for all 53 their own group was one of the two named; of the
  other 73, 67 got their own group. The notes quote the 87%.
- **Why twelve.** With four groups on one line, Groups 2 and 3 have narrow
  stretches, and none of the sets of ten tried placed 75% or more of every
  group. The twelve were picked by trying many sets in this test, so the
  figures may flatter the tool a little. Nine of the twelve pull toward the
  "Migration works" end when agreed with, so a reader who agrees with
  everything lands in Group 1; sets with more statements pulling the other
  way placed people less well.
- **The band.** The shaded band around the reader's dot is ±0.090 on the
  line, the 80th percentile of the leave-one-out error.
- **Drawing.** Each time the map script lays out the map, it calls every
  function in `window.__mapHooks` with the layout (`window.__mapLayout`: the
  line's ends and vertical position, the scale, the dot radius and the font
  size), so the reader's dot follows resizes. The band sits behind the axis
  and the dots, so they keep their colours. "You" goes under the dot unless
  it would touch an axis label, and then above it, with a halo in the card
  colour.
- **Keyboard and screen readers.** The opening button is a native button with
  `aria-expanded`. Each answer moves focus to the next statement, which
  screen readers read; the answers are native buttons (`aria-pressed` shows
  an earlier answer after Back), labelled by the statement. Progress ("3 of
  12") and the dot's place are announced with `aria-live`, and the result,
  which also says in words where the dot is, takes focus when it appears.
  "Start again" clears the answers and moves focus to the first statement.
- **Updating.** If the groups, the map, the circle or the export change,
  refit and rerun the leave-one-out test, then update the JSON and the notes'
  figure together. If the circle moves to another statement, the tool's first
  statement and the common-ground line move with it, and the set needs
  testing again.

## Layout

The page width is in rem (`.wrap{max-width:77.5rem}`), as on the other
migration results pages.

- The hero carries the headline, the shared intro on every migration
  results page (in its own paragraph, styled like the sentence after it), one
  sentence on the divide and the shared ground (ending with what the priority
  vote put first), the two buttons and the turnout ("2 November to 3 December
  2026 · 258 people took part · 219 in the four groups"). On the right
  sits one label per group: its size in people, its name and one plain line
  from its own defining statements, each linking to its group card
  (`#group-1` to `#group-4`). The circle with the headline figure, its ring in
  bands of the groups' colours, sits against the labels and links to where the
  groups agree (`#agree`). It never covers text.
- The groups section opens with the map, then the four group cards, then the
  caveat. The page then runs: where the groups agree, the six changes people
  want most, how this worked (with the notes) and what happens next.
- The headline is three set lines ("Wentworth wants" / "joined-up planning" /
  "for migration"), the middle one boxed in rose. Its longest line fills the
  text column at `--h1-fit: 10.6cqi`, and it never wraps.
- The hero's sizes and spacing follow the shared hero standard used on every
  migration results page (the block at the end of the stylesheet): text sizes
  follow the window height, the hero fills the first screen with its content
  centred, and the buttons stay on one row on wide layouts and stack at full
  width on phones. The page sets only `--h1-fit`. With 20px text the buttons
  end on the first screen at 1728×966, 1440×790, 1280×720, 1180×820 and
  1024×700; at 901×650 they don't. With four labels, the last label ends below
  the first screen on short windows 1,024px wide or narrower with 20px text
  (1024×700, 960×700 and 901×650).
- The map's height follows the highest pile.
- A notes row's paragraphs all sit in its right-hand column.

Check any hero change at 1728×966, 1280×720, 1180×820 and 1024×700 with a
20px default text size, at 1440×790, 1366×650 and 1536×730, and on a 375px
phone.

This file is excluded from the build via `.eleventyignore`.
