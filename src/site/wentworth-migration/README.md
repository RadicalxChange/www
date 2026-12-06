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
- The credit line, the Acknowledgement of Country (a placeholder for now) and
  the "What happens next" line wait for the office's confirmation.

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
