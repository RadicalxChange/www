# /southern-highlands-data-centres — Southern Highlands data centre pilot

Standalone single-page microsite presenting the results of the Southern
Highlands data centre pilot ("A Better Model for Data Centres"),
a community-led initiative of Highlands Homegrown Economy (convened with
WinZero), Regen Labs, RadicalxChange Foundation and BWD Strategic in the
Southern Highlands of NSW (online sessions in the
weeks of 14 and 21 September 2026, an in-person session on 20 October, an
open Polis conversation, and a report-back forum in Mittagong on 25 October
2026).

Like `/curtin-migration`, this page shares **nothing** with the rest of the
site: it does not extend `layouts/_base.njk`, and carries its own `<style>`,
inline `<script>`, header and footer. It is framed by the same thin RxC-branded
breadcrumb and footer bars (`.rxc-shell`, Bricolage Grotesque from Google
Fonts) as the other project microsites, and carries the site's Fathom
analytics snippet.

`index.njk` is raw HTML wrapped in `{% raw %}` so Nunjucks passes it through
untouched; the only Eleventy features used are the front matter (`permalink`,
and `eleventyExcludeFromCollections` while the page is unlisted) and the
site-wide posthtml transform. It reuses the Curtin page's stylesheet,
typefaces (Messer Condensed and Suisse Intl, subset to Latin), opinion-map and
pairs scripts, with a short block of additions, and ends with the partners'
colours in place of the Curtin page's (see Design rules).

It tells one story, in this order: the open conversation (the map with the
three groups along the line and a "Where would you sit?" tool, a card for
each group, then the starting conditions all three share: the count of
shared statements, two uncommon-ground pairs and all 22 in a fold); the priority vote, which points the same way (one ranked list of
all 13 conditions, by net votes); what the small groups said, in residents'
own words; the community's seven principles, each with where it came up in
the open conversation, the priority vote and the small groups; how it worked
(who took part, then one list of who did what); what happens next; and, at
the bottom, the independence and partner credits and the notes. The hero
keeps two layers apart: where residents stand (three groups, which differ on
whether they want a data centre here at all) and where they meet (the
starting conditions all three share). The sections that follow show the
split first, then the starting conditions the groups share, then the vote
and the small groups pointing the same way, and end on the principles
residents made of it. Each section opens with a line that hands on
from the one before. The order is logical, not the order things happened:
the vote came first, in the first online sessions, so the page says it
"points the same way", never that it followed the discussion. Backgrounds
alternate down the page (paper, tint, paper, ...).

The headline is "What Southern Highlands residents said about data centres":
it reports what residents said and leaves the framing to the lede. The lede:
"The Southern Highlands has spent years fighting proposals it never asked
for, most recently a gas-powered data centre near Moss Vale. How can the
community get on the front foot and set its own terms for future
development? What would a future proposal have to meet before residents
would even consider it? Most who took part are sceptical of a data centre
here, and many don't want one at all. But whatever their view, they agree
on some starting conditions for future developments, with the aim of
growing a regenerative economy that meets the needs and aspirations of the
local community. Meeting them would not mean a yes." "Many don't want one at
all" rests on the four outright-no statements: 35 of the 54 people who voted
on at least one agreed with at least one. The first sentence sets the scene,
not a finding. The two questions are the project's own framing, in its
partners' words: the community setting its own terms for future
development, and what a future proposal would have to meet first. Both are
about development in general, not the proposal near Moss Vale. The last
three sentences say where residents stand and where they meet, the aim the
starting conditions serve and what meeting them gets a proposal:
residents' consideration, and no more. Keep the framing lines in the
partners' words; if they change them, change the page to match. The first
three sentences and the last three are two paragraphs, as on the migration
pages: the setting and the questions, then the answer.
It says "some" because the groups share some
conditions, not all: 22 of the 75 statements that could be compared won at
least 70% support in all three groups. The conditions are necessary, not
enough, and many in Not here would still say no. Don't write that they
would "bring residents to the table", and don't drop "Meeting them would
not mean a yes": support would
contradict the line that the work is not evidence of support or consent. The lede names no conditions: the principles section gives them
in the community's own words. If a
list ever returns, back every item with a statement most of all three groups
agreed with or a top-seven priority-vote condition. A smaller line under the
buttons gives the dates and turnout, as on the other results pages
("September and October 2026 · 157 people took part · 104 in a group"). The first
button goes to the open conversation, the first section, the second to "What
happens next".

## Unlisted, in two versions

The page is unlisted for now, in two versions, so they can be compared:

- `/southern-highlands-data-centres/` (`index.njk`): the version this README
  describes, in story order, with the open conversation first and the
  principles as the payoff.
- `/southern-highlands-data-centres/b/` (`b/index.njk`): the page as it stood
  at commit `ea533f3`, before the sections were put in story order. It opens
  on the seven principles, then how it worked, the small groups and the
  priority vote, with the open conversation last. The README as of that
  commit describes it. It is that page byte for byte except for its address
  (permalink, canonical link and link-preview URL), the two unlisting lines
  below and the partners' colours, which both versions share so the
  comparison stays about the story (its headings predate the name "starting
  conditions", so none carries the mark). Otherwise don't edit it: it is
  there to compare, as it was.

Both carry `<meta name="robots" content="noindex">`, and
`eleventyExcludeFromCollections: true` keeps them out of the sitemap. Nothing
on the site links to either: the home page and `/projects` list the pilot
under "In the field now", with a link to the partners' project page, not to
these results.

When one version is chosen, it lives at `/southern-highlands-data-centres/`
and `b/` goes. If it is the second, move `b/index.njk` here, set its
permalink, canonical link and link-preview URL back to this address, and
bring this README in line with it. To list the page, remove the noindex
line and `eleventyExcludeFromCollections`, and add this card at the top of
"Recently completed" on `/projects`:

```html
      <article class="result">
        <div>
          <p class="num"><mark>92%</mark></p>
          <p class="claim">agreed the community should have a meaningful say in whether and under what conditions major data centres proceed, though residents were far apart on the risks of a data centre.</p>
          <p class="where">Southern Highlands data centres. 157 people cast 4,823 votes on Pol.is and added 146 statements, and 37 ranked 13 conditions with quadratic voting. With Highlands Homegrown Economy, Regen Labs and BWD Strategic, September to October 2026.</p>
          <a class="more" href="/southern-highlands-data-centres/">Read the results</a>
        </div>
        <div class="visual"><svg data-field="southern-highlands-data-centres" viewBox="0 0 160 160" aria-hidden="true"></svg></div>
      </article>
```

## Design rules

- Consent. The page must not read as consent, or as the language of a deal.
  The vote's explainer says the vote ranked conditions and did not ask
  whether a data centre should go ahead, and the independence box says
  residents may reach a conditional yes on better terms or a well-reasoned
  no. The note under the principles carries the partner's own lines: the
  pilot is non-statutory and meant to inform public discussion and policy
  development, and it "should not be cited by any proponent, consultant or
  party to proceedings as evidence of community support for, or consent to,
  a particular development". Keep that note directly under the principles.
- Calm design. One strong element per section: its heading, and at most one
  focal point. Yellow is a highlight, never a background (see Colours).
  Regular weight for anything people read (quotes, list items), bold only for
  short names. Fewer boxes and shadows: space and thin rules group things
  instead. Labels in quiet grey text, not pills. Every section opens the same
  way: the heading, then its text underneath.
- Colours. The partners' palette: navy #003C5F is the ink, the hero and the
  footer; lavender #C0B7F1 labels the hero and tints the quiet bands
  (#F1EEFC); RxC's yellow #EDFD38 (the palette's chartreuse) is the
  highlight. Yellow has one meaning all the way down, where the groups meet
  and what to do next: the hero's key phrase and the same phrase in the two
  headings that name it, the hero circle and the 22 beside the shared
  statements, the "They agree" side of each pair, and the solid buttons. It
  is never text or a thin line on white, where it can't be seen; on white,
  buttons keep a navy edge. The circle sits straight, like the labels beside
  it. In the dark theme the "They agree" sides get a yellow edge, not a
  fill: a dark yellow reads as olive, a group's colour.
- Spacing follows the migration results pages, measured on the built pages:
  110px around each section (72px on phones); 52px from a section's opening
  (eyebrow, heading and lead) to its content (32px on phones), with the
  heading 18px above its lead; 88px above a sub-heading and 26px below it;
  44px between a section's main parts; 28px before a fold; 22px before a
  small note; 20 to 24px between cards. The 22 count after the group cards
  opens the pairs, so the key and the pairs start 52px below it. What happens
  next keeps its asks centred beside the text, as the migration pages centre
  their closing circle, with its heading 26px above the text.
- One name for the shared ground. In its own sentences the page calls what
  all three groups share "starting conditions": in the hero ("some starting
  conditions"), the turning point after the group cards ("They agree on what
  would have to come first"), the vote's heading, the principles' heading
  and lead, the closing line and the share text. Residents' statements, the ballot wording, theme
  titles from the team's synthesis and the partner's independence lines keep
  their own words ("terms", "conditions"). So do the framing lines in the
  partners' words (the hero's first question, the small groups' lead and
  What happens next), which speak of the community setting its own terms
  for future development: they describe the project's aim, not the ground
  the groups share.
- The questions. The hero asks two, as questions rather than claims: how
  the community can get on the front foot and set its own terms for future
  development, and what a future proposal would have to meet before
  residents would even consider it. The second is the pilot's question,
  answered across its parts: the open conversation asked for reactions to a
  possible data centre, the vote ranked 13 possible conditions and the small
  groups talked through what to ask for. Don't write that every participant
  was asked it.
- Words the page avoids in its own sentences: "accept" (it read as the
  community giving in; residents' quotes keep their own words),
  "counter-offer" (it implies a negotiation the pilot was not part of),
  "Australia first", "bargain", and "representative" for the sample.
- Who took part. Delegates were invited, not chosen at random. The page says
  so, says the sample was not designed to be demographically representative,
  and names whom it sought out, in words that match the partner's page. Keep
  this wording the same everywhere. The 48 delegates is the partner's
  figure; 37 of them voted in the priority vote.
- The page has no section addressed to developers and no funding ask. The
  next-step line names developers alongside governments ("Bringing starting
  conditions like these to the table with governments and developers, before
  a proposal is made, is the next step in giving community voice real
  power.") and must not claim the pilot did this. If a developer-facing section ever returns, don't credit
  residents with the project team's own words ("good for good developers"
  came from the draft model's rationale column).
- The pilot ran alongside community opposition to the proposed gas plant and
  was not part of any negotiation over it. The funding line names no funder
  and no number ("independently funded by philanthropic organisations").
- The moratorium line is residents' call and the community partner's
  position, not RadicalxChange's. Its 70% is of those who voted on statement
  43 in the open conversation (32 of 46; 4 disagreed and 10 passed), and the
  line says so, with the counts in the notes: don't write it as 70% of
  residents or of everyone who took part. The two meetings with federal
  representatives are as the partners report them; the line says they have
  been secured, so it stays true before and after they take place.
- No special pleading. Every term and theme rests on the same rule as the
  others and sits where the data puts it. Don't pick out one item's best
  figure to lift a theme ("came eighth, but…"), and don't add an exception
  to a checking rule for one item.
- Groups are named, not numbered ("Not here", "Worried, not settled", "Open,
  if it's done well"), and appear in map order wherever they appear together:
  the hero labels, the summary bar, the cards, the legend, the pairs and the
  folded list. The map runs from more concerned (left) to more open (right),
  so the hero, the map and the cards read in one order. The pairs are titled
  by what all three groups want ("Show the full plan up front", "Protect the
  town water supply", "Assess environmental impacts before approval",
  "Strengthen the host community").
- Where the page and the project's media release of 26 October 2026 differ
  on a fact, the page follows the release: more than 160 residents at the
  forum, the proposal "near Moss Vale", the four representatives and their
  "in-principle support". That they agreed to arrange meetings with the
  relevant ministers came from the project team, not the release. The
  release's call for community to be the fourth pillar of the national data
  centre standards is on the page. National Cabinet backed mandatory national
  standards for large data centres on 26 August 2026; reports differ on
  whether its statement named water and land, so re-check before leaning on
  the detail. The release's Polis totals differ slightly from the page's; the
  page keeps its own, from the final export under the counting rule below.
- When something new has to go on the page, put it inside the section it
  belongs to rather than beside it, and measure the phone length before and
  after.

## Layout

- The type is set in rem, so the page's `.wrap` is too (`max-width:77.5rem`,
  in place of the Curtin sheet's 1240px). A reader whose browser default
  text size is 20px then gets a proportionally wider page. With the px cap,
  that reader saw the hero headline break into five lines and the sticker
  cover two of the quotes.
- The hero headline is set in three lines that never break ("What Southern
  Highlands / residents said about / data centres"): each is a block-level
  `nowrap` span. It is sized from its own column (`13.7cqi`, a container
  query unit), so the longest line fills about 97% of the column at any
  width, and from the window height (`11.5vh`), so the headline, lede and
  buttons fit one screen on a laptop. The longest line, "What Southern
  Highlands", is 7.052em wide in the display face. If the headline changes,
  measure the new longest line and set the
  cqi value to 96 divided by its width in em. There is no minimum size,
  because a floor would push the longest line out of a narrow phone column.
- The lede is 1.12rem on wide screens. Screens under 47.5em tall get a
  smaller headline and lede (1.03rem), and screens under 38em tall a smaller
  lede still (0.92rem). The heights are in em, so they also catch a taller
  window read at a larger text size. Two-column windows up to 68.75em wide
  give the lede a little more of the width (columns 1.2 to 1, a 36px gap),
  and set it smaller at each of those heights (1rem, 0.9rem and 0.84rem),
  since it runs longest there; under 38em tall they also cap the headline
  at 8vh. The lede's second paragraph cost about a line, so the shorter hero
  starts at 47.5em (it was 46.5em). The two questions and the aim made the
  lede longer again, so each lede size is 10 to 17% smaller than it was
  (1.3rem, 1.16rem and 1.02rem; 1.2rem, 1.07rem and 0.94rem in narrow
  two-column windows). Each time, a sweep of 216 window sizes at a 16px text
  size and 204 at 20px found nothing that fit the first screen before and
  overflows after, and the smaller lede now fits 1 size at 16px and 5 at
  20px that overflowed before. At 20px,
  two-column windows under about 1100px wide were already too narrow for
  the hero to fit one screen at most heights; the stacked layout starts at
  900px whatever the text size.
- The hero buttons have slightly less side padding than the Curtin sheet's,
  so the two sit side by side in a 1440px window at a 20px text size.
- The hero's right column holds one label per group (its count, name and a
  one-line description, linking to its card) under a small heading, "Where
  they stand", and the circle under its own, "Where they meet". The circle
  and its heading sit against the labels and cover no text. On phones they
  follow the labels. The labels have no caption: the turnout line under the buttons
  says how many people are in a group ("104 in a group").
- Check any hero change at these sizes: 1728×966 with a 20px default text
  size, 1440×790 (at 16px and at 20px), 1536×730, 1366×650, 1024×700 and a
  375px phone. Headless Chrome takes `--blink-settings=defaultFontSize=20`,
  but its window will not go narrower than about 500px, so check the phone
  in a browser's device emulation.
- Every section opens with its heading and its text underneath, at a reading
  width of about 46rem. "How it worked" puts who took part and the list of who
  did what on the left, and the two presenters' photos on the right. "What
  happens next" puts the asks beside the text, centred against it. Its text
  and the asks' opening line are 1.18rem, the section leads' size, and the
  text column is 1.5 times the asks' width, with lines capped at 40rem, so
  the asks fill about two thirds of the text's height at the test sizes.
  Each stacks to one column at 900px and under. After a wording change,
  check these at 1728×966 with 20px text and at 1024px, for a column left
  half empty.
- The principles section opens with the forum photo, then three cards, one
  per heading of the model, white on the tint. The cards share rows, so each
  kind of evidence lines up across them, and stack to one column under 62em
  (in em, so a larger default text size stacks them sooner). Each card gives
  its evidence in the page's order: open conversation, priority vote, small
  groups. Respect diversity runs under them as a slim bar, and the
  not-consent note under that, in quiet type.
- How it worked is one list: the 48 invited delegates, with the 10 small
  groups and the 37 who voted indented inside their sessions; the 157 in the
  open conversation alongside; the 160+ at the forum where both came
  together; and a line saying the numbers overlap. Every fact in it is the
  page's own (the earlier step cards said the same things).
- The page is about 28 screens of 812px on a phone. The hero's second button
  jumps to "What happens next", near the end.

## Assets

- Photos: `src/site/assets/southern-highlands/forum-*.jpg`, web-sized copies
  of the forum photos by John Swainston (the "JDS" files in the project's
  media folder).
- Link-preview image: `src/site/assets/southern-highlands-data-centres-og.png`
  (1200×630), rendered from the page's own fonts and copy, in the partners'
  colours. It shows the headline, the hero's first question ("How can the
  community get on the front foot and set its own terms for future
  development?"), a forum photo and the hero circle, each as the page has
  it, so it says nothing the page doesn't. The question says what the
  project is for, where a head count said only how many took part. The
  link-preview description names the same question. Version B shares the image,
  though its hero doesn't ask the question: if B is the version kept, drop
  the question from the image. Regenerate it if the headline, the question
  or the circle change.
- Priority vote ballots: `src/site/assets/southern-highlands/priority-vote-ballots.csv`,
  the 37 counted ballots with voter names removed and the order scrambled.
  Never publish the raw QV export: it carries voter names.

## Data and counting rules

- Polis: conversation `3ptindxrnf`, report `r4utekxcdbdadnswzmipc`, export of
  9 November 2026 after the conversation closed.
- As in the 29 October forum materials, two accounts are set aside:
  participant 0 (loaded the 40 starter statements) and participant 1 (passed
  on all 33 statements it saw). That leaves 157 people, 4,823 votes and 179
  statements that received votes (33 starters and 146 written by 79
  participants). With this rule every Polis figure in the forum deck
  reproduces exactly.
- Percentages are agrees out of everyone who voted on the statement (agree,
  disagree or pass), over all 157 people, grouped or not. Shown shares round
  halves up, as on the other results pages: statement 71's share in Open, if
  it's done well, 1 of 8, shows as 13%. Python's `round()` sends halves to even, so don't use
  it for shown figures.
- Groups. Polis placed 104 people in two groups, "more concerned" (91, Polis
  group 1) and "more open" (13, Polis group 0). The page shows three. "Open,
  if it's done well" is Polis's more open group. Polis's more concerned group
  is split where agreement with statement 70 (no large data centre in the
  Sydney water basin) changes most along the line, into "Worried, not
  settled" (47) and "Not here" (44). No one sits on that line: in the map's
  units (0 at the most concerned end), Not here runs to 0.262, Worried, not
  settled starts at 0.274, and the line is at 0.268. Group figures exclude the
  two accounts above. Where fewer than 20 people in a group voted, the page
  shows how many: as "(n voted)" after the percentage, or, on the group
  cards, as a count in place of the percentage ("6 of 6 in this group
  agree"), because "100%" overstates six votes.
- Why three, and how firm the line is (also in the page notes, "How we found
  three groups"). The split test the other results pages use (cuts every 1%
  from 20% to 80% of the group; a flip is 65% or more on one side and 35% or
  less on the other, with 10 or more voters a side and z of 3.3 or more;
  1,000 shuffles for chance) finds only one flip inside the 91, statement
  70. By that rule this is not a clear split, and the notes say the line is
  softer than the one Polis drew. The page draws it because the two
  questions that divide the 91, an outright no and the water basin, are the
  core of the matter: an outright no, 10 of 19 in Worried, not settled
  against 23 of 24 in Not here; statement 70, 1 of 10 against 16 of 18. A
  test on those two questions alone (2,000 shuffles, 8 or more voters a side)
  gives p of about 0.0015 and 0.001, but statement 70 was noticed in the data
  first, so treat that as descriptive.
- The map comes before the group cards, as on the other results pages: it
  shows how big each group is and where it sits before the cards say what
  sets each apart.
- The map has one job: to show who took part. It places all 104 grouped
  people, one dot each, along Polis's main divide, rebuilt from the vote
  matrix of the grouped people: PCA with missing votes set to the statement
  mean, scaled by sqrt(statements / votes cast), then a robust rescale so two
  outliers don't squash the rest. It is close to the Polis report's map but
  not identical. It runs from more concerned (left) to more open (right).
  Dots pile up in rounded heaps where people sit close together, as on the
  Warringah and Curtin pages: each drops near its place and rolls a little to
  the lowest free spot. No dot rolls across the line between Not here and
  the other groups, and on each side the dots drop from that line outwards,
  as on the Curtin page, so none wall up against it. There is no vertical
  scale. Dots glide into place when the map scrolls into view (reduced motion
  shows them in place).
- Each group is drawn in one of the partners' hues, at the nearest step that
  keeps 3:1 against the page and stays apart from the other two for
  colour-blind readers, in both themes: Not here #165D8B (navy's blue),
  Worried, not settled #7D8033 (olive) and Open, if it's done well #9181D2
  (lavender's violet); in the dark theme #206FA3, #898C35 and #A08EE8. The
  partners' own lavender is too pale for a dot on white, and their navy is
  the ink. Each name sits
  over the middle of its heap (between its 10th and 90th percentile dots),
  nudged apart where two would touch, with its count under it on wide
  screens; on phones a name may take two lines and the counts are left to
  the cards. There are no dividing lines and no key. Open's heap overlaps
  Worried's a little, because Polis grouped people on all their votes, not
  their place on the line: three people in Worried, not settled sit among
  Open's dots. Pointing at a name with a mouse fades everyone else.
- The map card's top row holds a one-line lead, "Each dot is one person,
  placed by how they voted.", and the "Where would you sit?" button on the
  right (it drops under the lead when the row is too narrow). The axis labels
  say which end is more concerned, so the lead doesn't. The hover hint sits
  under the chart. An earlier "Show me someone" button, which opened a random
  person's card, went when the tool came in.
- The group cards are stacked, in map order. Each starts with the group's
  count, name and a description that says where it stands on the two core
  questions:

  | Group | People | Description |
  |---|---|---|
  | Not here | 44 | They don't want a data centre here, and say no large one should go in the Sydney water basin. About half would still talk about a smaller one. |
  | Worried, not settled | 47 | They expect harm to the land and want approvals paused until the rules catch up. They are split on saying no outright, and most didn't take a side on the water basin. |
  | Open, if it's done well | 13 | They believe good design and the right conditions can avoid lasting harm, and they want real local benefits in return. None of them agreed with saying no outright. |

  The hero labels carry a one-line version of each.
- Every claim in a description is checked against how that group voted
  (agree out of everyone in it who voted). Each claim has a floor on how many
  voted as well as a range for the share: at least three in four of five or
  more voters for Open, if it's done well, and at least 60% of ten or more for
  the other two. "About half" and "split" need 40% to 60%. Not here: an
  outright no 23 of 24, statement 70 16 of 18, a smaller one (67) 9 of 17.
  Worried, not settled: harm to the land (13) 13 of 19, a pause (43) 11 of 17,
  an outright no 10 of 19, and 7 of 10 passed on statement 70. Open, if it's
  done well: no lasting harm (35) 6 of 6, local benefits (21) 6 of 6, and no
  one in the group agreed with an outright-no statement (9 voted on one).
  Four statements say no outright (83, 84, 98 and 129); statement 70 is about
  where, so it is not one of them.
- The cards at each end show "What sets them apart": three statements most
  of the group agreed with, ranked by how far its share runs ahead of the
  nearer other group. The middle card shows "Where they stand": the two
  statements where Worried, not settled sides most with Not here (most of
  both agreed, under half of Open) and the two where it sides most with Open,
  ranked the same way. A fifth box would show a statement it backs more than
  both neighbours, on 20 or more voters; none qualifies. A group needs 10 or
  more voters on a statement (5 for Open, if it's done well), a tie goes to
  the statement more of the group agreed with, and statements the pairs show
  are skipped, so nothing appears twice. The picks: Not here 70, 83 and 57
  (57 ties 59 exactly and has more agreeing); Worried, not settled 92 and 74
  like Not here, 4 and 17 like Open; Open, if it's done well 1, 35 and 75.
  Every card shows all three groups' figures.
- Plain language is a rule for the whole page. Keep voting terms such as "passed" and "voted on" out of
  the page's own sentences (they belong in the folded notes), prefer two
  short sentences to one long one, use everyday words ("asking the
  community", not "engagement"; "fund", not "resource"), and make sure a
  reader can tell what every "one" or "it" points at. Residents' statements,
  the ballot wording, the model's principle names and the lines from the
  brief stay word for word.

  An earlier draft had five stances. A review found that finer than the votes
  allow: people in the two groups voted on a median of 33.5 of the 179
  statements, so some claims rested on two or three voters, and "A firm no"
  held only 9 of the 33 sceptical-group people who had agreed with an
  outright no. Don't split the line further without checking how many voters
  stand behind each claim.
- The hint under the map names the gesture that works on the device in hand:
  "Hover over a dot" with a mouse, and "Tap a dot" on touch screens, where
  the dots are about 7px wide and a tap picks the nearest person.
- The hover card leads with the person's group, then "Why they sit here":
  - how many of the 17 concerns they agreed with, out of those they voted on,
    with a small meter (this tracks position closely: correlation 0.81);
  - "Like most of their group, they agreed:" and the statement highest on
    their group's list, the ranking behind the group cards (pairs included),
    that they agreed with. Five people, all in Worried, not settled, agreed
    with none of them, so their card shows no quote. A group's list holds
    only statements most of that group agreed with, on enough voters, so no
    card quotes a view its group didn't back, and nothing is left out by
    hand. Statement 98 has too few voters in two groups to be on any list.

  The earlier two-group balance bar is gone, because the page names Polis's
  two groups only in the notes.
- `#map-data` rows use the Curtin page's `DATA.people` format: the place on
  the line (0 at the most concerned end, 1 at the most open), an unused 0, the
  group (0 Not here, 1 Worried, not settled, 2 Open, if it's done well),
  votes, agree %, statements written, the Polis participant id (the page
  ignores it; it lets every dot be checked against the export), concerns
  agreed, concerns voted on, the quoted statement (or -1), "a" and 1 when
  there is one. `#map-data` also carries `cut` (the line between Not here
  and Worried, not settled, in the same units), `groups` (the names in map
  order) and `texts` (the quoted statements as the page shows them).
- "Where would you sit?" is the Curtin page's tool. Its button opens a strip
  in the map card that asks ten statements one at a time (agree, disagree or
  pass). After six agree or disagree answers a "You" dot appears on the map,
  with a soft band for the uncertainty. The result has two parts, like the
  hero. "Where you stand" names the closest group, or both groups when the
  answer lands near the line between them. "Where you meet the others"
  follows for a visitor who agreed with statement 8 or 23, the two shared
  statements among the ten: "Like more than 3 in 4 people in every group, you
  want:" and the one or two they agreed with, each with the agreement ring,
  worded as on the principle cards ("a say in whether and how data centres
  proceed", "cooling that doesn't compete with the town water supply"). A
  visitor who agreed with neither gets the first part only. Nothing is sent
  or stored: the script makes no requests and uses no storage.
  - The statements are picked by rule, not by testing for accuracy: the
    seven starter statements most closely linked to the map position
    (Pearson's r, among statements with 35 or more grouped voters): 22, 1, 0,
    13, 38, 35 and 27; statement 70, which splits Not here from Worried, not
    settled more than any other; and two that all three groups share, 8 (the
    hero circle) and 23 (the water pair's). Visitors see them in the order
    8, 22, 1, 13, 70, 35, 38, 0, 27, 23. Nine are starter statements and
    one, 70, was written by a resident. Their wording is the export's.
  - Placement is a straight-line fit of each grouped person's map position
    on their answers (agree 1, disagree -1, pass 0; a statement they didn't
    vote on takes its average), as on the Curtin page.
  - Boundaries: the page's line between Not here and Worried, not settled
    (0.268), and the threshold between Worried, not settled and Open, if
    it's done well that misplaces fewest people by where they sit on the map.
    Two thresholds tie, each misplacing two people; the tool uses the lower,
    0.643, which misplaces one person from each group, where 0.689 would
    misplace two from Open.
  - The test: each grouped person who agreed or disagreed with at least six
    of the ten is placed by a fit to everyone else. Each person saw only
    some statements, so only 33 of the 104 qualify. It put 28 of those 33 in
    their own group, and 30 of the 33 in their own group or between it and a
    neighbour. That is a thin check, and the page's note gives its figures.
    The band is the test's root-mean-square error (0.114 on the 0-to-1
    line). The margin, half of it rounded (0.06), is how close to a line an
    answer has to land for the tool to name both groups.
  - `#wwys-data` holds the statements, the fit (intercept, weights and the
    averages used for skipped statements), the boundaries, margin and band,
    the six-answer minimum, the group names with the hero labels'
    descriptions and `meet` (the lead and the short wording of statements 8
    and 23). The strip's markup, styles and script are
    the Curtin page's, changed only to name groups with their colour dots
    and to say "closest to" or "between". The map shares its scale through
    `window.__mapLayout` and `window.__mapHooks`, so the dot sits on the same
    line as everyone else's.
- Framing without spin. The groups are reported as found, and the notes say
  which line Polis drew and which the page drew. The section heading is
  "Mostly sceptical, but in different ways". It has no lead: the hero labels,
  the map and the cards show the three groups and their sizes. The page
  deliberately does not say "it just comes down to conditions", or that the
  scepticism is "about how and where, not whether". The linked Polis report
  shows the four outright-no statements at 52% to 77% of the more concerned
  group, so a reader can check.
- The caveat under the group cards follows from the groups: "People chose to
  take part, so these groups describe who joined the conversation, not the
  whole Highlands." (An earlier lead-in to the principles, "For many
  residents, the first question is where", is gone. If it returns: about half
  of those who voted on statement 70 agreed, 17 of 33, and "most of the
  Highlands" rests on the project's blog, around 95% of the region in the
  Warragamba Dam catchment.)
- The 17 concerns are the statements where Polis's two groups' net votes
  point opposite ways and differ by at least 0.5 (at least 3 decided votes in
  the more open group and 5 in the more concerned group), on the more
  concerned side. Agreement with them rises from right to left: 15% of votes
  in Open, if it's done well, 61% in Worried, not settled and 87% in Not here.
- The shared statements are the 22 that at least 70% of each of the three
  groups agreed with. A statement can be compared only with at least 5
  voters in Open, if it's done well and 10 in each of the other two; 75 of
  the 179 statements had that many. In every group, most people backed at
  least three in four of the shared statements they voted on. The turning
  point after the group cards, "They agree on what would have to come first",
  opens with the count in large type, marked with the agreement ring ("22
  statements won at least 70% support in all three groups."). Then "People
  who took part wrote 18 of them" (the other four, 8, 15, 23 and 30, are
  starter statements) and a line on what uncommon ground is.
  The two pairs are its examples, and
  one fold after the pairs lists all 22, strongest first (by the lowest of
  the three groups' shares, then the average). With two groups the same rule
  found 28; six drop with three
  (33, 39, 61, 81, 111 and 123), each under 70% or under 10 voters in one of
  the two sceptical groups. Shares are worked out in whole numbers, so a
  share exactly on the line counts.
  Statements are shown as people wrote them, apart from three plain
  typos corrected on the page and named in its notes: 37 ("could allow let",
  one of the team's own starter statements), 69 ("imperitive") and 75
  ("exisiting"). The Polis export and report keep the originals.
- We tested for an unlikely-allies section (Curtin-style) and found nothing
  that holds up. People open to a smaller data centre (statement 67) don't
  share any other view more than chance would allow (best p = 0.22). Other
  cross-cutting statements have too few overlapping yes/no votes to test.
- Uncommon-ground pairs (RxC's choice): statements 1 and 56, 22 and 23, 13
  and 15 ("Nature"), 27 and 39, 71 and 80. A pair can show only if all three
  groups back its agreed statement, which rules out 27 and 39 (9 of 13 in
  Worried, not settled backed 39, 69%). The page shows the two whose agreed
  statement has the highest share in its least supportive group: 71 and 80
  (90%) and 22 and 23 (88%). 1 and 56 (87.5%) and 13 and 15 (71%) are left
  out, and their statements stay in the fold. The pairs sit inside the open
  conversation, under "They agree on what would have to come first". Each
  split shows a gap of at least 40 points between two groups, and each
  agreeing side carries the agreement ring.
  The dumbbells show all three groups, with one dot split into slices where
  shares tie, as on the Curtin page.
- Priority vote (quadratic voting): 39 ballots exported. One empty ballot is
  set aside, and where two ballots carry the same name only the later one
  counts, as on the other results pages. That leaves 37. The session used a
  public voting link, so its records can't show who cast which ballot. Two
  ballots share a stand-in name; the later is row 21 of the export's Voters
  sheet, because the export keeps same-name rows in the order they were
  saved, and the project's earlier blog totals are exactly the totals
  without it. The forum materials counted both (38 ballots), so their totals
  are slightly higher. Net votes are votes for minus votes against; ranks
  tie where nets tie (=2nd and =10th), the better-backed condition first.
  The notes state this rule. Order ties by this rule only, never by hand: an
  order that suits the story is special pleading.
- The section ("The starting conditions residents put first") is
  one ranked list of all 13 conditions: one bar per condition, scaled to the
  top net vote, with its net votes only. Most voters backed most conditions,
  so per-row backing added little; the notes give the range instead (every
  condition backed by at least 27 of the 37, none opposed by more than 3),
  and the ballots file has the rest. Its lead hands on from the pairs: "The
  priority vote points the same way. Five of its top six conditions match
  statements that most people in every group of the open conversation agreed
  with." The notes name the statements matched to the top six (20, 23, 33,
  39, 12 and 4) and the exception, shared computing power, which 11 of 26 in
  Not here backed. The ranked list shows what came first, so no finding
  sentence sits over it. (An earlier one named the two pairs' themes, tied
  for second. Water recycling is the vote's match for the water pair's
  shared statement, 23; the ongoing benefit matches the host-community pair
  by theme only, since its closest statement is 33, an ongoing share of the
  value, and the pair's is 80, strengthen the community hosting it.) The
  caption explains the vote in three steps: 37 of the 48 delegates each had
  99 credits for or against 13 possible conditions for any proposal; each
  extra vote on the same condition costs more; and the vote ranked
  conditions without asking whether a data centre should go ahead. How the
  team drafted the conditions is in the notes. The rows say "net votes" and
  the notes define them, so there is no caption under the bars.

  An earlier version led with six cards for the top six, each with its
  closest statement from the conversation. They went when the full ranking
  came in: the top six then appeared twice, and the cut at six was
  arbitrary (sixth place had +80 net votes, seventh +79).
- Quotes come from the nine online small groups (the Session 2 breakouts of
  23 and 24 September), from automated transcripts, lightly tidied: repeated
  words and fillers removed, Australian spelling, and one place name the
  transcript got wrong (the Wingecarribee River). The page notes say where
  the quotes come from. No quote carries a name, and none may: the project
  team asked for that.
- The quotes section ("In their own words") follows the project team's
  synthesis of the ten small groups, which sorts quotes from the ten small groups into themes and counts how many
  groups raised each. The ten are the nine online breakouts and one
  in-person session on 20 October. The page shows every theme raised in at
  least half of the groups, most common first, each with a ten-dot count and
  one quote (three for the top theme). Its lead says only what the small
  groups did: the ten-dot counts show how often each theme came up, and the
  same themes coming up from group to group is the agreement this section
  shows.

  | Theme on the page | Groups |
  |---|---|
  | Protect air, water, quiet and nature | 8 |
  | A community-controlled fund, independent of council | 7 |
  | Clear information and a real voice | 7 |
  | The real decisions sit with the state, not council | 6 |
  | Renewable energy as a baseline | 5 |
  | Get on the front foot and set our own terms | 5 |
  | Strong local skills, but stretched volunteers | 5 |

  A line under the cards names the four themes raised in four groups. The
  counts are the team's reading of the transcripts; nothing in this repo can
  re-derive them. The titles on the page are plain-language versions of the
  document's theme names.

  Every quote is from an online group. The document asks that the in-person
  session's quotes be checked with participants before publication, so none
  is used. To add or change a quote, keep the speaker's words in order and
  cut only fillers and repeats.
- The hero circle is statement 8: more than 3 in 4 in all three groups
  agreed the community should have "a meaningful say in whether and under
  what conditions major data centres proceed" (20 of 22 in Not here, 16 of
  16 in Worried, not settled, 8 of 10 in Open, if it's done well). It holds
  both halves of the process's position, whether and on what terms, in
  residents' own vote. Its ring shows the groups' colours: Not here on top,
  Worried, not settled at the sides, Open, if it's done well underneath.
  The Projects card (under "Unlisted, in two versions" until the page is
  listed) gives the statement's overall figure, 92% (45 of 49), and counts
  the priority vote as the page does (37 ballots).
- The agreement ring. The circle's ring, small, marks ground all three
  groups share wherever the page shows it: beside the 22, on each pair's
  agreeing side, on the principle cards' open conversation lines and in the
  tool's "Where you meet the others". It marks nothing else, so a reader
  learns it once.
- The seven principles appear word for word as Highlands Homegrown Economy
  publishes the Southern Highlands Model (the "Why" graphic on its project
  page, read 16 November 2026), with each description's first letter
  capitalised, under the partner two-pager's three headings. The checker
  holds the exact wording; if the partner's page changes, change this page
  to match. The forum slides in the photos show earlier names ("Clean
  Power"); the 26 October media release used earlier wording and called the
  fifth principle "Shared Value". The model's dollar benchmark is
  deliberately left out. The principles come after the small groups, as what
  residents made of the evidence, under "The same starting conditions,
  wherever residents were asked"; their lead reads "Whether or not they want
  a data centre here, all three groups back the same starting conditions for
  attracting positive future development that could meet the needs of their
  community. Residents turned them into seven principles." The purpose is
  the project's framing, in the partners' words; the finding is that all
  three groups back the same conditions. The cards' evidence rows show
  where the conditions came up: the open conversation, the priority vote and
  the small groups.
  The tags on the small-group themes, the vote rows and the pairs use the
  same three heading names, placing each item under the heading it plainly
  asks for (two themes fit none and have no tag).
- What happens next opens with the early-say principle: "Communities are
  usually asked too late, after the key choices are made. This pilot asked
  residents to help set the terms for future developments, to reduce the
  likelihood of inappropriate development and increase the chance of
  development that results in positive impacts for the community." (Not
  "first": the team drafted the vote's conditions and the model before
  residents saw them.) It names
  the representatives once, in the photo caption; its next paragraph says the
  community presented its principles to them, "pictured below", and that
  they gave the seven principles in-principle support, so the support can't
  be read as support for a data centre. The closing line leads into the
  asks, and "Thank you, Southern Highlands." closes the text. The data links
  sit once, at the end of "About this pilot"; the footer credits the photos,
  and the independence box names the partners and their roles.
- The partners' own names. The page names the project once, as A Better
  Model for Data Centres, where "About this pilot" lists the partners, and
  says the project team is writing "a full report and a handbook" (not a
  blueprint), both as the partners' project page gives them (read 7 December
  2026). It gives no date for either, so the page doesn't go stale. The model
  keeps the page's own words ("the community's model", "the draft model"),
  and the notes name it as the partners publish it, the Southern Highlands
  Model.
- The small groups' lead gives their make-up as the partners describe it
  (four online sessions, nine breakout groups and an in-person group that
  brought the total to ten), what the groups deliberated on and what the
  results can be used for, then how to read the counts. The use it names
  (helping the community advocate for positive development and set terms
  that make negative development less likely) is the project's aim, not a
  finding. Version B takes the make-up and the line on the counts only.
- The priority vote opens with why it was run: with scepticism the
  overwhelming sentiment, the delegates deliberated on what conditions, if
  any, a future development should have to meet. "If any" keeps a no open.
  The open conversation shows the same lean: 91 of the 104 people placed in
  a group are in the two more concerned groups. The notes say the project
  team drafted the 13 conditions to reflect the different opinions people
  have on data centres.

The page supports light and dark mode. To update copy or figures, edit the
HTML directly. Every figure on the page has been checked against the
exports; the scripts that recompute them are kept outside this repo, because
the priority-vote workbook carries voter names.

This file is excluded from the build via `.eleventyignore`.
