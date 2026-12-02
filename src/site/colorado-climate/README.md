# /colorado-climate — Coloradans on a changing climate

Standalone single-page microsite presenting what Colorado residents said in
fall 2026 about living with a changing climate and what the state should do
first. RadicalxChange Foundation ran the engagement for Colorado's Office of
Climate Preparedness and Disaster Recovery, to inform the update to the
state's Climate Preparedness Roadmap: an online Pol.is conversation
(September to mid-October 2026) and a live online session on 7 October 2026
(small-group conversations, a live Pol.is conversation and a quadratic vote on
priorities).

## Unlisted for now (December 2026)

The page is live at `/colorado-climate/` so it can be shared for review with
the Office, but it is deliberately kept out of sight:

- it carries `<meta name="robots" content="noindex">`;
- `eleventyExcludeFromCollections: true` keeps it out of `collections.all`, so
  it is not in `/sitemap.xml`;
- it has no `data-pagefind-body`, so site search does not index it;
- nothing links to it: it is not in `/projects/` (`_data/projects.yaml`,
  `projects/*.md`), on the home page or in the menus.

Before it is listed publicly: remove the noindex meta, add a link-preview
image like the migration pages' (`/assets/<page>-og.png`, with `og:image` and
`twitter:image`), decide on a projects entry, and update "What happens next"
once the Roadmap is published (it says the update is due in December).

Links to the state: the hero links "Colorado's Climate Preparedness Roadmap"
to the December 2023 Roadmap (PDF on colorado.gov), and the closing "About the
Roadmap" button goes to the Office's page on colorado.gov. Point both at the
updated Roadmap once it is out.

## Build

Like `/curtin-migration` and the other migration pages, this page shares
**nothing** with the rest of the site: it does not extend
`layouts/_base.njk`, and carries its own `<style>`, inline `<script>`, header
and footer. It is framed by the same thin RxC-branded breadcrumb and footer
bars (`.rxc-shell`, Bricolage Grotesque from Google Fonts) as the other
project microsites, and carries the site's Fathom analytics snippet.

`index.njk` is raw HTML wrapped in `{% raw %}` so Nunjucks passes it through
untouched; the only Eleventy features used are the front-matter `permalink`
and the site-wide posthtml transform. All data is embedded in the file. The
only asset it takes from the site is the shared favicon
(`/images/logos/favicon.png`).

Fonts: Archivo (headings and text) and Source Serif 4 (quotes), both under the
SIL Open Font License, embedded as WOFF2 data URIs under the local names
"CO Display", "CO Sans" and "CO Serif". Colours are tokens at the top of the
style block, with a dark-mode set; the two group colours were checked with a
palette validator against both surfaces.

## Data

- Online conversation: the Pol.is export of 13 October 2026 (linked from the
  page's notes).
- Live online session: the Pol.is export of 9 October 2026, counting only
  residents (the team's test accounts are left out).
- Priority vote: the quadratic-vote results of 7 October 2026. The chart shows
  each priority's votes divided by the number of voters, to one decimal.
- Small-group conversations: quotes are word for word from the transcripts,
  with filler words left out ("…" marks a cut). The transcripts are not
  published, and the page names no one: each quote is placed only by the
  region the speaker lives in.

Statements appear verbatim. The map is recomputed from the online vote matrix
with the same PCA method Polis uses, and shows the main divide left to right
in rounded heaps (`swarm()` in the page script). Each group's name, size and
a one-line description sit above its heap on wide screens; on phones the map
shows "Group 1" and "Group 2" and a key under it gives the names, sizes and
descriptions (the labels on the map take their text from that key). The
notes at the end of the page ("Notes for checking the numbers") explain every
count and threshold.

This file is excluded from the build via `.eleventyignore`.
