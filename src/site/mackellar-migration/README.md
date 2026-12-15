# /mackellar-migration — Mackellar community conversation on migration

Standalone single-page microsite presenting the **preliminary** results of the
Mackellar community conversation on migration, run by the RadicalxChange
Foundation with Dr Sophie Scamps MP, Federal Member for Mackellar (online
conversation open since 30 October 2026; priority vote at a community session
on 19 November 2026).

Like the other migration results pages, this page shares **nothing** with the
rest of the site: it does not extend `layouts/_base.njk`, and carries its own
`<style>`, inline `<script>`, header and footer, framed by the shared RxC
breadcrumb and footer bars (`.rxc-shell`). `index.njk` is raw HTML wrapped in
`{% raw %}`; the only Eleventy features used are the front matter and the
site-wide posthtml transform. It is built from the Wentworth page's code, the
newest build of the format every migration results page shares.

Fonts come from Google Fonts: Roboto throughout, as on the MP's site. The
colours follow the MP's site: the light blue of its navigation bar (`#92C7EA`)
for the hero, the "they agree" halves and the closing section, its navy
(`#004270`) for type on them, the boxed headline line, the buttons, the circle,
the clear-no card and the section listing where the groups agree, and its pale
blue (`#E7F0FA`) for the tinted section. Its yellow (`#FFDD69`) appears only
on the closing "Thank you, Mackellar" sticker, away from the groups' golds.
The three groups use gold, a lighter violet and violet, the same values as
the Warringah page, whose three groups have the same names. They pass the
dataviz palette checks in both modes against this page's own backgrounds; the
one contrast warning in each mode (the lighter violet on white, the violet on
the dark background) is covered by labels, since every group is named wherever
its colour appears. No red marks a group or the change most voters opposed. The
page has light and dark modes; the hero and the closing section keep their
light blue in both, and the hero's white group labels keep their light-mode
text.

Its link-preview image is `src/site/assets/mackellar-migration-og.png`
(1200×630, referenced by the `og:image` and `twitter:image` tags). It was
rendered from the page's own fonts and copy: the boxed headline, a line saying
these are preliminary results from the conversation, the three groups with
their sizes and the circle's figure. It has no turnout line. If the headline,
the groups or the circle change, regenerate it.

## While the results are preliminary

- The page carries `<meta name="robots" content="noindex">` and
  `eleventyExcludeFromCollections: true`, which keeps it out of the sitemap.
  Remove both when the results are final.
- It is not linked from /projects, the home page or anywhere else.
- The status line reads "Preliminary results, data to 12:47am AEDT, 10
  December 2026" (the Polis export of 2026-12-09T13:47:38Z). The conversation
  is still open, so every figure can move: rerun the page on the final export
  and update the status line, the dates and the preview image.
- The credit line, the Acknowledgement of Country and the "What happens next"
  line (placeholders for now) wait for the office's wording.

## What is counted

- **Statements:** only the 193 statements people could vote on: 36 starter
  statements and 157 written by people taking part. The moderators held back
  255 others and 135 more were still waiting for review; no one but their
  authors voted on them, and they are not counted or shown.
- **People:** the 544 people who voted on at least one of those statements,
  casting 38,045 votes. Polis's own count is 572: it also counts 28 people whose
  only votes were on their own statements, which the moderators held back or
  hadn't yet reviewed. For three of the 544, the only vote was the agreement
  Polis records when someone adds a statement. The starter account never voted.
- **Groups (269 / 109 / 76):** Polis found two groups this time, 336 and
  118 people (with 77 people on 20 November, it had found three). Inside each,
  the stance test finds a clear split along the main divide, and the two parts
  that meet at Polis's border can't be told apart, so the page shows three
  groups, numbered left to right along the map (see "How the three groups were
  found"). Group 1, "Migration works" (269), is the far end of Polis's larger
  group (its group 1). Group 3, "Fewer, chosen more carefully" (76), is the far
  end of its smaller group (its group 0). Group 2, "Fewer, but flexible" (109),
  is the rest of both: 67 people from the larger group and 42 from the smaller.
  The names come from the four-name ladder every migration results page uses,
  where each name means the same position on the starter statements all five
  conversations share. Group 2 fits its name cleanly; Groups 1 and 3 fit theirs
  less than cleanly:
  - "Migration works" asks that at least 3 in 4 agree that migration keeps
    their workplace and community going (statement 8); 72% of Group 1 do (117
    agree, 9 disagree and 36 pass, of 162). No other name fits better: the
    next asks that most feel too many have come too quickly (statement 3), and
    16% of Group 1 do.
  - "Fewer, but flexible" asks that most feel too many have come too quickly
    (statement 3), that at least 7 in 10 back tighter selection (statement 21
    or 23) and that most back the care-worker visa pathway and quick
    sponsorship for genuine shortages (statements 24 and 16). In Group 2 they
    are 66%, 78% (statement 21), 88% and 80%. Each of its two parts fits the
    name on its own (the 67: 56%, 73%, 90% and 79%; the 42: 76%, 84%, 87% and
    80%). Neither part fits "Works, but slower", which asks that at least 85%
    value what migration has brought (statement 30: 64% of the 67 and 65% of
    the 42 do) and that under 70% back tighter selection.
  - "Fewer, chosen more carefully" asks that the care-worker visa pathway and
    quick sponsorship for genuine shortages (statements 24 and 16) not get most
    of the group; 52% (27 of 52) and 59% (23 of 39) of Group 3 agree, so on
    those two statements alone it would fit "Fewer, but flexible". Otherwise
    they match the other seats' groups of that name: 12% agree with statement 8
    and 37% with statement 30 (that the food, festivals and friendships
    migration has brought make life here good), and they reject the workforce
    case (statement 95: 30% agree and 59% disagree; 198: 26% and 67%; 54: 12%
    and 76%). Five statements split Group 3 from the 42 in Group 2 (see "How
    the three groups were found"), so the two aren't shown as one.

  Each group's description in the hero is one plain sentence drawn from its
  own defining statements. 90 people are not in a group: each voted on six
  statements or fewer, too few for Polis to place them (it places people from
  seven votes), and 10 of them only passed. Nobody Polis placed only passed, so
  the rule that leaves such people out of the groups changes nothing here, and
  nobody in a group passed on 9 in 10 or more of their votes.
- **Percentages:** the share of a group who agreed, out of those in the group
  who voted on the statement (passes count as votes). Where fewer than 20 in a
  group voted, the page shows how many: twice on this export, both on
  statement 349 in the list of shared statements (14 people in Group 2 and 17
  in Group 3 voted on it). Shown percentages round halves up, and the 7-in-10
  bar for shared statements is applied before rounding.
- **Statements all three groups agreed with:** at least 70% agreement in each
  of the three groups, with at least 10 voters in each: 22 statements, all
  listed in the fold under the pairs. (With Polis's two groups it would be
  31.) Each of the five pairs is titled by what all three groups back, and its
  halves are labelled "They disagree on" and "But all three back". Every
  statement in the pairs has at least 20 voters in each group. The headline,
  the sentence under it and the circle rest on statement 89 (immigration
  levels aligned with our capacity to provide housing, healthcare, transport
  and other essential services: 118 of 152, 47 of 52 and 43 of 44 agreeing),
  and on statements 9 and 41, also backed by at least 7 in 10 in every group
  (72%, 89% and 94%; 73%, 95% and 98%). The circle's "More than 3 in 4" is the
  largest simple fraction below statement 89's lowest share, 78%. The first
  half of the sentence rests on statement 3 (too many people have arrived too
  quickly: 16%, 66% and 93% agreeing) and on Group 1's card: three statements
  on refugees and humanitarian migration that 73% to 85% of Group 1 back,
  against at most 24% of any other group.
- **Statements where the groups took opposite sides:** one group's majority
  agreed and another's majority disagreed, with at least 8 voters in each of
  those groups: 50 statements. The hover cards count each person's votes on
  these.
- **Group cards:** Group 1's and Group 3's cards each show three statements
  most of the group agreed with, where every other group's share was at least
  30 points lower (with at least 10 voters in each group). No statement sets
  Group 2 that far apart, so its card shows two statements where it sides with
  Group 1 (most of Group 2 and of Group 1 agree, and under half of Group 3;
  ranked by Group 2's gap to Group 3), two where it sides with Group 3 (the
  same the other way round) and one it backed more than both (ranked by its
  lead over the higher of the other two). Every statement on Group 2's card
  has at least 20 voters in each group, and the notes say so; without that
  floor, its rule would pick statements with as few as 13 voters in a group.
  No statement is on two cards. Side by side, the two columns share their rows
  (CSS subgrid), so the boxes line up even when only one column's heading
  wraps. The cards leave off statements that mainly pass judgment on other
  people. RadicalxChange chose the statements, and the page's notes say so.
- **Priority vote:** 48 ballots using 4,407 credits; none used fewer than 10
  credits, so none is set aside. Names are matched ignoring capitals and
  spacing, and where someone voted more than once their last ballot counts:
  39 voters (seven people voted more than once). The voting site stores no
  times, but its database records the order ballots arrived in, which shows
  each person's last ballot; that order was read without copying any names.
  Net votes are votes for minus votes against; no two of the top six have the
  same net. The matching conversation statements are the starter statements
  written on the same ideas, and for the employer ban a resident's statement
  that employers who abuse their power should face harsh penalties; close in
  meaning but not identical in wording. A card says "The groups split on this
  one" only when two groups are 30+ points apart, on opposite sides of 50%
  agreeing, with 10+ voters in each; where the lower group had at least as
  many agreeing as disagreeing, it says that group was divided, and where any
  group has under 10 voters it makes neither claim. Here only the
  English-class card says the groups split (statement 27: 66%, 17% and 8%
  agreeing). The line above the cards counts the top six whose matching
  statement most of every group agreed with: five. Faster removals has no
  close match in this conversation, but it is seventh, so its card isn't
  shown.

## The map

The map is one row along the main divide: the first principal component of
the vote matrix, computed the way Polis does (centred on each statement's
mean, missing votes left at the mean, and each person's projection scaled up
by how few statements they voted on). It explains 17% of the variation in the
votes, against 6% for the next dimension. Recomputed from the votes, the
agreement in each of Polis's two groups matches Polis's own figures for every
statement.

Each group has its own stretch of this line: the borders between the page's
groups are two cuts along it (see "How the three groups were found"). Polis
places people using more than this one line, so its own two groups overlap on
it, and its border runs through Group 2: 30 of the 67 people Polis put in its
larger group sit within the stretch of the 42 it put in its smaller group, and
all 42 sit within the 67's stretch. The notes say so in plain words.

The dots are drawn as rounded heaps: each dot drops near its true place on the
line and settles in the lowest free spot within a few dot widths, paying for
every step it moves sideways, so crowded stretches pile up like sand rather
than standing in columns. Nothing stops a dot at the two borders, so the
heaps run on smoothly from one group to the next, and a dot near a border can
settle just past it; its colour still shows its group. The dots have a
5.2px radius (2.9px in the phone layout), as on the other pages with a few
hundred people.

## How the three groups were found

Polis tries two, three, four and five groups (k-means clustering on its map of
people) and keeps the number that separates people most clearly (a silhouette
score). With 454 people placed, it keeps two.

That shows the main divide, but not differences inside each group, so the page
runs the stance test used on every page inside each of Polis's groups. It lines
the group up along the main divide, tries splitting it at every 1% from 20% to
80% of the way through (at least 15 people a side), and counts the statements
that clearly split the two parts: at least 65% of one part agree and at most
35% of the other, with at least 10 voters on each side and a two-proportion z
of at least 3.3. The first cut with the most such statements is kept. Both of
Polis's groups split:

- **The larger group (336):** the 269 people at the far end (Group 1) part ways
  with the other 67 on 12 statements (22, 23, 27, 28, 34, 45, 47,
  103, 117, 156, 202 and 305), with at least 12 voters on each side of every
  one. In 1,000 random orders of the group's members (a permutation test,
  seeded so it can be rerun), the same search never found more than two such
  statements, and in 847 of the orders it found none. Without the 17 people in
  the group who passed on at least half their votes, 10 of the 12 still split
  it. The two parts passed about equally often on these statements (22% and
  24% of their votes on them). Counting only people who agreed or disagreed,
  four of the 12 (27, 28, 45 and 103) still meet the bar; on the other eight,
  one of the two parts is divided rather than opposed (the 67 on 22, 34, 47
  and 202; Group 1 on 23, 117, 156 and 305).
- **The smaller group (118):** the 76 people at the far end (Group 3) part
  ways with the other 42 on five statements (18, 95, 107, 198 and
  225), with at least 27 voters on each side of every one. Random orders never
  found more than three, and in 671 of 1,000 found none. Without the four
  people in the group who passed on at least half their votes, all five still
  split it; counting only people who agreed or disagreed, four of the five
  still do (all but 107).

The other 67 and the other 42 meet in the middle of the map, on either side
of Polis's border. Run between them, the same test finds no statement that
splits them. In 1,000 random splits of the same 109 people into 67 and 42
(seeded so they can be rerun), it found up to two such statements, and none
in 964. Both parts fit the same ladder name, "Fewer, but flexible" (see
"Groups" above). So the page shows them as one group, Group 2, by this rule:
when the two parts that meet at Polis's border fit the same ladder name and
the test finds no statement that splits them, they are shown as one group.
Run inside Group 2 along the same line, the stance test's best split (22
people and 87) finds one statement (13), and 326 of 1,000 random orders find
at least as many (up to three), so Group 2 has no split that chance can't
match.

The three groups voted on a median of 67, 53 and 75 statements (true medians,
halves rounded up); inside Group 2, the 67 voted on a median of 27 and the 42
on 139. The page's notes give each statement's figures and say all of this in
plain words.

The test for unlikely allies, applied across the three groups (statements with
at least 10 voters and 30% to 70% agreeing in each group; only people who
agreed or disagreed with both statements in each pair; a Mantel-Haenszel odds
ratio across five strata of people's overall agreement, counting every vote),
tries 171 pairs from 19 statements and finds none that passes, and none that
comes close: the strongest link (statements 2 and 121) has an odds ratio of
6.0 and z of 2.9, against a bar of 4 and 3.3. So the page has no allies
section, and the notes say so in one line.

## Hover cards

Hover-card examples follow the rule used on every results page, across the
three groups. The candidates are the 50 statements where the groups took
opposite sides. For each group a person voted like, the card can show one
statement the person voted on the same way as that group, preferring, in
order: a statement the person agreed with over one they disagreed with; the
one that group most widely shared (the share of the group on its side, as a
95% Wilson lower bound, so small samples count for less); the one more of that
group voted on; then the lower statement number. A statement picked for two
groups is shown once, under both groups ("Like most of Groups 2 and 3").
Nothing is chosen or removed by hand. The page's notes say this in plain
words.

`DATA` (the map rows and hover texts, in the `page-data` script tag), the
content below the map (the pairs, the shared list and the priority vote, in
`PAIRS`, `SHARED` and `QV`) and every figure in the text (each element marked
`data-k`) are generated from the export and the ballot file; the wording
around them is edited in the page directly. The group names and the hero
labels' lines are set in one place in the generator. The scripts and the
frozen export live outside the repository. Every figure, quote and hover-card
value is checked against the export before each push.

## Where would you sit? (December 2026)

A "Where would you sit?" button in the map card's top row lets a reader answer
ten statements from the conversation and see where they would sit on the map.
It is the tool on the Curtin page, with this page's statements, groups, map
and colours. It all runs in the reader's browser: the block makes no network
requests and stores nothing (no cookies, local storage or analytics events),
and the result says so.

- **How it works.** The button, solid navy like the hero's first button (and
  light in dark mode, as the old button was), takes the place of the old "Show
  me someone" button under the map, which is gone with its code and its row;
  the touch hint now reads "Tap a dot to see how that person voted." (hovering
  or tapping a dot still shows that person's card). The button opens a strip
  between the button row and the map that asks the statements one at a time: a
  count ("3 of 10"), the statement in quotes, Agree, Disagree and Pass, and
  Back. The strip keeps one height from the first statement to the result, so
  the map stays put, and on opening the page scrolls only as far as it takes
  to show the strip and the map together (at 1728×966 with 20px text the card
  grows by 159px and fits). After six agree-or-disagree answers the reader's
  dot appears on the map with its band, and it moves with each answer after
  that; a line beside the buttons says where it is. After the last statement
  the strip shows one line naming the group ("You’d be closest to Group 2:
  Fewer, but flexible.", or "You’re between …" near a border), the
  common-ground line, "Start again" and the privacy line. A reader who reaches
  the end with fewer than six agrees or disagrees is told so and can go back.
  The dot shows only while the strip is open. On phones the strip sits above
  the map too, with the three answer buttons sharing the full width. The
  strip is in the page's tint. The reader's dot and band are in the page's
  yellow, with an ink ring around the dot: of the page's own colours, it is
  the one that stays clear of all three groups' colours in light and dark mode.
- **The script.** The block's script is the one on the Wentworth page
  (Curtin's, for any number of borders, with the line beside the buttons held
  at its longest), with one change: the result takes the same height as the
  questions. Every statement here fits on one line at 1728px wide, so without
  it the result would be about 30px taller than the questions and the map
  would drop when it appears. The result's wording and markup are unchanged.
- **Statements.** Ten, in this order: 89, 8, 28, 27, 156, 54, 23, 22, 18, 12.
  Seven are starter statements, which every migration conversation shares; 89,
  156 and 54 were written by people in Mackellar. 89 is the statement behind
  the circle at the top; 156 and 54 sit one on each side of the main divide.
  Most of every group agreed with 89 and 12 (70% or more in each, with 10 or
  more voters in each), so they come first and last. 22, 23, 27, 28 and 156 are
  among the statements on which Group 1 and the other 67 split, and 18 is one
  on which Group 3 and the other 42 split (see "How the three groups were
  found"), so both of Group 2's borders are covered. Agreeing moves the dot
  toward Group 1 on five of them (8, 27, 54, 22 and 18) and toward Group 3 on
  three (28, 156 and 23), and a little on 12; 89 barely moves it. A reader
  who agrees with all ten lands in Group 1 (0.33 on the line), and one who
  disagrees with all ten in Group 2 (0.52). Between 192 and 273 of the 454
  people in a group took a side on each. The texts are word for word from the
  export, as everywhere on the page.
- **Common ground in the result.** If the reader agreed with statement 89, the
  result names the page's main finding in the words of the circle at the top:
  "Like more than 3 in 4 people in every group, you want migration to keep
  pace with homes and services." More than 3 in 4 agreed with it in each
  group: 118 of 152 voters in Group 1, 47 of 52 in Group 2 and 43 of 44 in
  Group 3. A reader who disagreed with it or passed gets no line. The line is
  built from the circle, so it follows a change there.
- **Placement.** A straight-line fit of each person's place on the map's line
  (`DATA.people` x) on their answers to the ten: agree +1, pass 0, disagree
  −1, and a statement they didn't vote on takes its average. It is fitted on
  all 454 people in a group, lightly ridged (λ = 1, intercept not penalised).
  A reader's position is the intercept plus each weight times their answer
  (the average for a statement not answered yet), kept between 0 and 1.
  Everything the block needs is in
  `<script type="application/json" id="wwys-data">`: the statements, the
  intercept, weights and averages, the borders, the margin, the band, the
  minimum number of answers, the group names and descriptions (the same as the
  hero labels) and the common-ground line with its statement (`common`).
- **Groups.** The position is read against the two cuts along the map's line
  (see "The map"), each midway between the last dot of one group and the first
  of the next as the page places them: 0.41185 and 0.6322. Within 0.06 of a
  border the result names both groups.
- **Minimum.** Six agree-or-disagree answers; passes don't count towards it.
- **Accuracy.** Tested by leaving each person out in turn, refitting on
  everyone else and placing them from their own answers. Of the 220 people who
  agreed or disagreed with at least six of the ten, 195 (89%) landed in their
  own group: 114 of 126 in Group 1, 40 of 48 in Group 2 and 41 of 46 in Group
  3. 50 of the 220 were within 0.06 of a border, and for all 50 their own
  group was one of the two named; of the other 170, 159 got their own group.
  The notes quote the 89%.
- **How the ten were chosen.** Group 2's stretch of the line is narrow (about
  a fifth of it), so a large error can carry someone from near one border to
  near the other, where "between" would name two groups that aren't theirs.
  Every set of the same shape was tried: 89 first and 12 last, six starters
  from the 14 that follow the map's line most closely (leaving out the most
  sensitive ones, as on the other pages), and one resident's statement on
  each side of the divide from a short list that leaves out statements that
  judge people or are about who belongs here. Of the sets that placed 85% or
  more overall and 75% or more of every group, this one placed the most people
  in their own group while naming everyone's own group within 0.06 of a
  border. The figures come from trying many sets on the same people, so they
  may flatter the tool a little.
- **The band.** The shaded band around the reader's dot is ±0.126 on the line,
  the 80th percentile of the leave-one-out error.
- **Drawing.** Each time the map script lays out the map, it calls every
  function in `window.__mapHooks` with the layout (`window.__mapLayout`: the
  line's ends and vertical position, the scale, the dot radius and the font
  size), so the reader's dot follows resizes. The band sits behind the axis
  and the dots, so they keep their colours. "You" goes under the dot unless it
  would touch an axis label, and then above it, with a halo in the card
  colour.
- **Keyboard and screen readers.** The opening button is a native button with
  `aria-expanded`. Each answer moves focus to the next statement, which screen
  readers read; the answers are native buttons (`aria-pressed` shows an
  earlier answer after Back), labelled by the statement. Progress ("3 of 10")
  and the dot's place are announced with `aria-live`, and the result, which
  also says in words where the dot is, takes focus when it appears. "Start
  again" clears the answers and moves focus to the first statement.
- **Updating.** If the groups, the map, the circle or the export change, refit
  and rerun the leave-one-out test, then update the JSON and the notes' figure
  together. If the circle moves to another statement, the tool's first
  statement and the common-ground line move with it, and the set needs testing
  again.

## Layout

The page width is in rem (`.wrap{max-width:77.5rem}`), as on the other
migration results pages.

- The hero carries the headline, the intro shared by every migration
  results page (in its own paragraph, styled like the sentence after it), one
  sentence on the divide and the shared ground, the two buttons and the
  turnout ("Since 30 October 2026 · 544 people have taken part · 454 in the
  three groups"). On the right sits one label per group: its size in people,
  its name and one plain sentence from its own defining statements, each
  linking to its group card (`#group-1` to `#group-3`). The circle with the
  headline figure, its ring in bands of the groups' colours, sits against the
  labels and links to where the groups agree (`#agree`). It never covers text.
  There is no line about the priority vote, because the sentence already says
  what most people want.
- The groups section opens with the map, then the three group cards, then the
  caveat. The page then runs: where the groups agree, the six changes people
  want most, how this worked (with the notes) and what happens next.
- The hero follows the one standard shared by every migration results page
  (pasted at the end of the page's CSS): text sizes and spacing follow the
  window height, the hero fills the first screen with its content centred,
  the buttons stay on one row on wide layouts and stack at full width on
  phones. The page sets its headline fit, `--h1-fit:8.8cqi`, at which the
  longest line fills 95% of the text column (less where a short window caps
  the headline's size), and one rule of its own:
  its label descriptions are full sentences, so on desktop windows under 34em
  high the labels tighten one step more.
- The headline is three set lines ("Mackellar wants" / "migration to keep
  pace" / "with homes and services"), the middle one boxed in navy, and never
  wraps.
- Allowing 56px for the browser's bars, the buttons (on one row), the
  turnout line, the labels and the circle are on the first screen at
  1728×966, 1440×790, 1280×720, 1180×820 and 1024×700 with 20px text, and at
  1728×966, 1536×730, 1440×790, 1366×650, 1280×720 and 1024×700 at the
  standard text size. With 20px text the buttons end at 739 of 910
  (1728×966), 568 of 664 (1280×720), 612 of 764 (1180×820) and 585 of 644
  (1024×700). With taller browser bars (143px), the buttons end below the
  first screen at 1024×700 (570 of 557), 960×700 (559 of 557) and 901×650
  (617 of 507) with 20px text, as they did before this refresh, and the last
  label ends below it at the same three sizes.
- The map's height follows the highest pile.
- A notes row's paragraphs all sit in its right-hand column.

Check any hero change at 1728×966, 1280×720, 1180×820 and 1024×700 with a
20px default text size, at 1440×790, 1366×650 and 1536×730, and on a 375px
phone.

This file is excluded from the build via `.eleventyignore`.
