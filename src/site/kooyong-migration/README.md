# /kooyong-migration — Kooyong community conversation on migration

Standalone single-page microsite presenting the results of the Kooyong
community conversation on migration, run by the RadicalxChange Foundation with
Dr Monique Ryan MP, Federal Member for Kooyong (online conversation from 9
November to 8 December 2026, final export 9 December 2026; priority vote at a
community session on 9 November 2026).

Like the other migration results pages, this page shares **nothing** with the
rest of the site: it does not extend `layouts/_base.njk`, and carries its own
`<style>`, inline `<script>`, header and footer, framed by the shared RxC
breadcrumb and footer bars (`.rxc-shell`). `index.njk` is raw HTML wrapped in
`{% raw %}`; the only Eleventy features used are the front matter and the
site-wide posthtml transform. Fonts come from Google Fonts: Outfit for
headings and Open Sans for text, as on the MP's site. The colours follow the
MP's site: deep indigo `#190d51` for headings, buttons and the stickers, bright
teal `#00b4ce` for the boxed headline line and accents, and pale teal
`#ccf0f5` for the hero and the closing section. The two groups use gold and
violet, of equal weight and neither of them the MP's colours. Because the MP's
palette sits close to the violet used on other pages, Group 2's violet here is
a little warmer (`#8a4fd0`), and violet never sits on an indigo or lavender
ground: both group cards share one neutral grey, the section listing where the
groups agree is a dark teal, and dark mode uses teal-slate surfaces. No red
marks a group or the change most voters opposed. The page has light and dark
modes; the hero and the closing section keep their pale teal in both.

Its link-preview image is `src/site/assets/kooyong-migration-og.png`
(1200×630, referenced by the `og:image` and `twitter:image` tags). It was
rendered from the page's own fonts and copy: the boxed headline, a line
saying these are results from the Kooyong community conversation on migration,
November and December 2026 (no head count), and two statements most people in
both groups agreed with (107 and 36). If the headline or those statements
change, regenerate it.

## Unlisted

- The page carries `<meta name="robots" content="noindex">` and
  `eleventyExcludeFromCollections: true`, which keeps it out of the sitemap.
- It is not linked from /projects, the home page or anywhere else.
- The status line reads "Completed, December 2026", with a dark dot: voting
  closed on 8 December, the day of the last vote.
- The footer carries the Acknowledgement of Country. The credit line waits for
  the office's confirmation.

## What is counted

- **Statements:** only the 175 statements people could vote on: 36 starter
  statements and 139 written by people taking part. The moderators held back
  14 others; no one but their authors voted on them, and they are not counted
  or shown.
- **People:** the 121 people who voted on at least one of those statements,
  casting 11,722 votes. This matches Polis's own count. The starter account
  never voted.
- **Groups:** Polis's own groups, except that someone whose every vote was a
  pass is not placed in a group, as on the other migration results pages:
  Group 1 "Migration works" (71 people) and Group 2 "Fewer, but flexible"
  (33). 17 people are not in a group: 16 voted on too few
  statements for Polis to place them (one of them only passed, on 2
  statements, and one person's only vote was the agreement Polis records when
  someone adds a statement), and 1 whom Polis placed in its smaller group
  passed on all 43 statements they voted on. A pass doesn't show where
  someone stands; Polis places such people because it reads a pass as halfway
  between agree and disagree.
- **Percentages:** the share of a group who agreed, out of those in the group
  who voted on the statement (passes count as votes). Where fewer than 20 in a
  group voted, the page shows how many.
- **Shared statements:** at least 70% agreement in both groups, with at least
  10 voters in each: 16 statements, all listed in the fold under the pairs.
  Each of the five pairs is titled by what both groups back, and its halves
  are labelled "They disagree on" and "But both back", so the card reads as
  one sentence.
- **Statements where the groups took opposite sides:** one group's majority
  agreed and the other's majority disagreed, with at least 8 voters in each
  group: 43 statements. The hover cards count each person's votes on these.
- **Group cards:** each shows three statements most of the group agreed with
  and far fewer of the other group did, chosen by RadicalxChange: statements
  about what each group wants, including what it values. The page's notes say
  so.
- **Priority vote:** ballots that used fewer than 10 credits are set aside
  (one, which was empty), names are matched ignoring capitals and spacing, and
  where someone voted more than once their last ballot counts: 52 voters. The
  voting site stores no times, but its database records the order ballots
  arrived in, which shows each person's last ballot; that order was read
  without copying any names. Net votes are votes for minus votes against; no
  two changes have the same net. The chart shared after the session shows 54
  voters because it matches names exactly and keeps each person's fullest
  ballot (the first listed where two used the same credits); the top six are
  the same either way, in the same order. Each of the top six cards leads with
  its net votes, since they set the order, with one bar on a shared scale (the
  top change is full width) and the backers and opposers as a small line under
  it. The clear-no card shows its net alone, and the other six in the fold
  lead with their nets. The matching conversation statements are the starter
  statements written on the same ideas, close in meaning but not identical in
  wording; the employer ban has no close match, so its card says so.

## The map

The map is one row along the main divide: the first principal component of
the vote matrix, computed the way Polis does (centred on each statement's
mean, missing votes left at the mean, and each person's projection scaled up
by how few statements they voted on). It explains 24% of the variation in the
votes, against 6% for the next dimension. Recomputed two-way groups agree with
Polis's for 101 of 104 people. Near the border the two groups' dots mix,
because Polis places people using more than this one line.

The dots are drawn as rounded heaps: each dot drops near its true place on the
line and settles in the lowest free spot within three dot widths, paying for
every step it moves sideways (a spot's cost is its height plus 0.9 times its
shift; four widths at 0.7 on phones). So crowded stretches pile up like sand
rather than standing in columns. With about 100 people in the groups, the
dots are drawn larger than on the bigger seats' pages (7px, or 3.6px in the
phone layout), so the map isn't a thin line.

## Two groups, and no unlikely allies

The stance test used on the other pages looks inside each group for a point
along the line where answers flip: cuts every 1% from 20% to 80% of the group,
at least 15 people a side, and a statement flips when at least 65% agree on
one side and at most 35% on the other, with at least 10 voters a side and z of
at least 3.3. In Group 1 the best cut (the 22 people nearest Group 2 against
the other 49) gives 5 such statements (25, 51, 53, 90 and 123), while random
orders of the group give at most 3 (ten runs of 1,000 orders each never gave
more). But it is thin: the 22 voted on
about half as many statements as the 49 (a median of 72 against 149), so
each of the five rests on 10 to 16 of their votes, and on none of the five
did most of the 49 disagree (many passed). Counting only agrees and
disagrees, none of the five passes the test. So the page keeps two groups,
and the notes say what the test found and why. In Group 2 (33 people) the
best cut gives one such statement, and random orders give up to 2.

The test for unlikely allies pairs the statements both groups split on at
similar rates (30% to 70% agreeing in each, within 15 points), and asks
whether the same people back both, allowing for people who agree with most
things (a Mantel-Haenszel odds ratio across five strata of people's overall
agreement; a pair passes with an odds ratio of at least 4, z of at least 3.3,
and at least 8 backers in each group). None of the 36 pairs passes, so the
page has no allies section, and the notes say so in one line.

## Hover cards

Hover-card examples follow the rule used on every Teals results page. Each
person's card shows up to two of their votes: one where they voted like
Group 1 and one where they voted like Group 2. The candidates are the 43
statements where the groups took opposite sides, limited to those the person
voted on the same way as that group. The card prefers, in order: a statement
the person agreed with over one they disagreed with; the one that group most
widely shared (the share of the group on its side, as a 95% Wilson lower bound,
so small samples count for less); the one more of that group voted on; then
the lower statement number. Nothing is chosen or removed by hand. The page's
notes say this in plain words.

`DATA` (the map rows and hover texts, in the `page-data` script tag), the
content below the map (the pairs, the shared list and the priority vote, in
the `content-data` script tag), every figure in the text (each element marked
`data-k`) and the title and link-preview text in the head are generated from
the final export and the ballot file; the wording around them is edited in the
page directly. The scripts and the frozen export live outside the repository. Every figure, quote and hover-card value
is checked against the export before each push.

## Where would you sit? (December 2026)

A "Where would you sit?" button in the map card's top row lets a reader answer
ten statements from the conversation and see where they would sit on the map.
It works as on the other migration results pages that carry the tool; the
statements, the fit and the group names are Kooyong's. It all runs in the
reader's browser: the block makes no network requests and stores nothing (no
cookies, local storage or analytics events), and the result says so.

- **How it works.** The button, solid like the hero's first button, takes the
  place of the old "Show me someone" button, which is gone with its code and
  the row under the map; the touch hint now reads "Tap a dot to see how that
  person voted." (hovering or tapping a dot still shows that person's card).
  The button opens a strip between the button row and the map that asks the
  statements one at a time: a count ("3 of 10"), the statement in quotes,
  three answers (Agree, Disagree and Pass) and Back. The strip keeps the
  height of the longest statement, so the map stays put while the reader
  answers, and on opening the page scrolls only as far as it takes to show the
  strip and the map together. After six agree-or-disagree answers the reader's
  dot appears on the map with its band, and it moves with each answer after
  that; a line beside the buttons says where it is. After the last statement
  the strip shows one line naming the group ("You’d be closest to Group 1:
  Migration works.", or "You’re between Group 1: Migration works and Group 2:
  Fewer, but flexible." near the border), the common-ground line, "Start
  again" and the privacy line. A reader who reaches the end with fewer than
  six agrees or disagrees is told so and can go back. The dot shows only while
  the strip is open. On phones the strip sits above the map too, with the
  three answer buttons sharing the full width.
- **Size.** At 1728×966 with 20px text the card grows by 130px while asking
  and by 158px with the result, and the whole card fits the screen. At the 13
  window sizes used for the hero, with 16px and 20px text, the whole open card
  fits at 22 of the 26. At 1366×650, 1280×650, 960×700 and 901×650 with 20px
  text it doesn't, and the page scrolls to show the strip and the map
  together, which fit.
- **Statements.** Ten, in this order: 107, 8, 3, 59, 106, 34, 21, 18, 28, 12.
  Seven are starter statements, which every migration conversation shares;
  107, 59 and 106 were written by people in Kooyong. 107 is the statement
  behind the circle at the top. Most people in both groups agreed with 107 and
  12 (70% or more in each, with 10 or more voters in each), so they come first
  and last. The other eight are the statements whose answers most closely
  track where people sit on the map, taking turns between its two sides: the
  three strongest starter statements on each side, and on each side the
  strongest statement written by a person in Kooyong that most people in the
  groups voted on, leaving out lines a reader might find harsh or that
  question whether migrants belong (59 on Group 1's side and 106 on Group
  2's). The texts are word for word from the export, as elsewhere on the page.
- **Common ground in the result.** If the reader agreed with statement 107,
  the result names the page's main finding in the words of the circle at the
  top: "Like more than 4 in 5 people in both groups, you want a bipartisan
  migration plan, 10 or more years ahead." (More than 4 in 5 agreed with it in
  each group, with 20 or more voters in each.) A reader who disagreed with it
  or passed gets no line.
- **Placement.** A straight-line fit of each person's place on the map's line
  (`DATA.people` x) on their answers to the ten: agree +1, pass 0 and disagree
  −1; a statement they didn't vote on takes its average. It is fitted on all
  104 people in a group, lightly ridged (λ = 1, intercept not penalised). A
  reader's position is the intercept plus each weight times their answer (the
  average for a statement not answered yet), kept between 0 and 1. Everything
  the block needs is in `<script type="application/json" id="wwys-data">`: the
  statements, the intercept, weights and averages, the border (`boundaries`,
  one value), the margin, the band, the minimum number of answers, the group
  names and descriptions (the same as the hero labels) and the common-ground
  line with its statement (`common`).
- **Groups.** The position is read against the border between the two groups
  on the map: 0.428, midway between the last Group 1 dot (0.4214) and the
  first Group 2 dot (0.4345). Within 0.06 of it the result names both groups.
- **Minimum.** Six agree-or-disagree answers; passes don't count towards it.
- **Accuracy.** Tested by leaving each person out in turn, refitting on
  everyone else and placing them from their own answers. Of the 80 people who
  agreed or disagreed with at least six of the ten, 73 (91%) landed in their
  own group: 53 of 57 in Group 1 and 20 of 23 in Group 2. 9 of the 80 were
  within 0.06 of the border, where the result names both groups; of the other
  71, 69 got their own group. The notes quote the 91%.
- **The residents' statements.** 59 and 106 take the places of starters 27 and
  23, the starters that would otherwise come next on each side. On the 78
  people who agreed or disagreed with at least six of both sets, the
  starters-only set put 68 in their own group and this set 71, and this set
  names both groups for 9 of them, against 11. Fewer people voted on 106 (58
  took a side, against 69 to 82 for each starter statement), so in the test
  its answers are more often the average.
- **The band.** The shaded band around the reader's dot is ±0.104 on the line,
  the 80th percentile of the leave-one-out error.
- **Drawing.** Each time the map script lays out the map, it calls every
  function in `window.__mapHooks` with the layout (`window.__mapLayout`: the
  line's ends and vertical position, the scale, the dot radius and the font
  size), so the reader's dot follows resizes. The dot and its band are the
  MP's bright teal, which neither group uses. The band sits behind the axis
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
- **Updating.** If the groups, the map or the export change, refit and rerun
  the leave-one-out test, then update the JSON and the notes' figure together.

## Layout

The page width is in rem (`.wrap{max-width:77.5rem}`), as on the other
migration results pages.

- The hero carries the headline, the intro used on every migration results
  page (in its own paragraph, styled like the sentence after it), one
  sentence on the divide and the shared ground (ending with what the
  priority vote put first), the two buttons and the turnout ("… 121 people
  took part · 104 in the two groups"). On the right
  sits one label per group: its size in people, its name and one plain line
  from its own defining statements, each linking to its group card
  (`#group-1`, `#group-2`). The circle with the headline figure, its ring
  half in each group's colour, sits against the labels and links to where
  the groups agree (`#agree`). It never covers text. There are no quote cards
  in the hero and no at-a-glance row; residents' words are in the group cards.
- The groups section opens with the map, then the two group cards, then the
  caveat. The page then runs: where the groups agree, the six changes people
  want most, how this worked (with the notes) and what happens next.
- The group names, the map's short label and the hero labels' lines are set
  in one place in the generator, so a rename is one change.
- The headline is three set lines ("Kooyong wants" / "a bipartisan plan" /
  "for migration"), the middle one boxed in teal. It is sized from its column
  (`--h1-fit: 12.6cqi`), capped by the window height, and never wraps.
- The hero's sizes and spacing follow the standard shared by the migration
  results pages: the block at the end of the page's CSS,
  unchanged, with the page setting only its headline's column fit (`--h1-fit`
  on `.hero-text`). Text sizes follow the window height, the hero fills the
  first screen with its content centred, and the buttons stay on one row on
  wide layouts, stepping down in size as the text column narrows. On phones
  they stack at full width.
- Checked in browser windows from 901 to 1728px wide and 650 to 966px tall,
  at 16px and 20px text: the buttons fit the first screen at 25 of 26 sizes.
  At 901×650 with 20px text they wrap onto two rows and end below the first
  screen, and the second label ends just below it, as before the standard.
  The labels and the circle fit everywhere else. The turnout line, under the
  buttons, ends below the first screen at five sizes with 20px text (1280×650,
  1024×768, 1024×700, 960×700 and 901×650).
- The map's height follows the highest pile.
- A notes row's paragraphs all sit in its right-hand column.

Check any hero change at 1728×966, 1280×720, 1180×820 and 1024×700 with a
20px default text size, at 1440×790, 1366×650 and 1536×730, and on a 375px
phone.

This file is excluded from the build via `.eleventyignore`.
