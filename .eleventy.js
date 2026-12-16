const pluginRss = require("@11ty/eleventy-plugin-rss");
const markdownIt = require("markdown-it");
const katex = require("katex");
const yaml = require("js-yaml");
const fs = require("fs");
const { DateTime } = require("luxon");
const posthtml = require("posthtml");
const beautifyHtml = require("js-beautify").html;
const uslug = require("uslug");
const lodashChunk = require("lodash.chunk");
const libraryData = require("./src/data/updates/library");
const papersData = require("./src/data/updates/papers");
const fetchPodcastsReplayed = require("./src/data/updates/podcasts-replayed");
const fetchPodcastsRadicalxchanges = require("./src/data/updates/podcasts-radicalxchanges");
const nunjucks = require("nunjucks");

module.exports = function (config) {
  const isDev = process.env.RXC_DEV === "true";
  if (isDev) {
    console.log("Running with RXC_DEV set to true");
  }

  // Adding this just for the absoluteUrl filter used in 11ty examples
  config.addPlugin(pluginRss);

  // Support rendering data to markdown
  let markdown = markdownIt({
    html: true,
    linkify: true,
    typographer: true,
  })
    // The `replacements` core rule converts (c)->©, (r)->®, (tm)->™, (p)->§,
    // ...->…, --->—, --->–, +-->±. Disable it so phrases like "501(c)(3)" and
    // list items like "(a) ... (b) ... (c) ..." render literally. Smart quotes
    // remain on (handled by the separate `smartquotes` rule).
    .disable("replacements")
    .use(require("markdown-it-anchor"), {
      slugify: uslug,
    })
    .use(require("markdown-it-toc-done-right"), {
      slugify: uslug,
      listClass: "list-aligned",
      listType: "ul",
      containerClass: "toc",
      containerId: "toc",
      itemClass: "toc-item",
      linkClass: "toc-link",
    })
    .use(require("markdown-it-footnote"));
  markdown.renderer.rules.footnote_block_open = () => `<hr/>\n<ol>\n`;
  markdown.renderer.rules.footnote_block_close = () => `</ol>\n`;
  // Wrap tables in a box that scrolls sideways (.table-scroll in rxc.css), so
  // a table wider than a phone doesn't widen the page. The table keeps its
  // own markup and semantics.
  const renderToken = (tokens, idx, options, env, self) =>
    self.renderToken(tokens, idx, options);
  const tableOpen = markdown.renderer.rules.table_open || renderToken;
  const tableClose = markdown.renderer.rules.table_close || renderToken;
  markdown.renderer.rules.table_open = (tokens, idx, options, env, self) =>
    `<div class="table-scroll">\n` + tableOpen(tokens, idx, options, env, self);
  markdown.renderer.rules.table_close = (tokens, idx, options, env, self) =>
    tableClose(tokens, idx, options, env, self) + `</div>\n`;
  config.setLibrary("md", markdown);
  config.addFilter("markdown", (value) => markdown.render(value));
  config.addFilter("latex", (content) => {
    return content.replace(/\$\$(.+?)\$\$/g, (_, equation) => {
      const cleanEquation = equation.replace(/&lt;/g, "<").replace(/&gt;/g, ">");

      return katex.renderToString(cleanEquation, { throwOnError: false });
    });
  });

  config.addFilter("safe", (content) => {
    return new nunjucks.runtime.SafeString(content);
  });

  // Support YAML for data
  config.addDataExtension("yaml", (contents) => yaml.load(contents));

  // Formatting for dates
  function readableDate(dateStr) {
    return DateTime.fromISO(dateStr, { zone: "utc" }).toLocaleString(
      DateTime.DATE_FULL
    );
  }
  config.addFilter("readableDate", readableDate);
  config.addFilter("htmlDateString", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("yyyy-LL-dd");
  });

  // Default href filter
  config.addFilter("defaultHref", function (value, defaultHref) {
    if (value === "#") {
      return defaultHref;
    } else {
      return value;
    }
  });

  // Default slugs
  config.addFilter("defaultSlug", function (customSlug, title) {
    if (!customSlug) {
      return uslug(title);
    } else {
      return customSlug;
    }
  });

  // Path to wiki file on Github
  config.addFilter("editPath", function (absolutePath) {
    return absolutePath.replace("./src/site/wiki/", "https://github.com/RadicalxChange/www/blob/main/src/site/wiki/");
  });

  // Array.slice()
  config.addFilter("slice", function (array, ...args) {
    return array.slice(...args);
  });

  // Where podcast episodes live for listeners. Simplecast is the feed host, not where people listen.
  const YOUTUBE_CHANNEL = "https://www.youtube.com/channel/UCxRk8v1Wcxa1TIKTvqrtSOw";
  const SPOTIFY_SHOW = "https://open.spotify.com/show/1Dra7JqDbgw1eXJRk7Pq5e";
  function listenLink(title) {
    return `${YOUTUBE_CHANNEL}/search?query=${encodeURIComponent(title)}`;
  }
  const seriesOf = (v) => { try { return typeof v === "string" ? JSON.parse(v) : (v || []); } catch (e) { return []; } };

  async function buildMediaAll(collectionApi) {
    const all = []
      .concat(
        collectionApi
          .getFilteredByGlob("src/site/updates/announcements/*")
          .map((item) => ({
            url: item.url,
            date: item.data.date,
            readableDate: readableDate(item.data.date),
            title: item.data.title,
            postType: "Announcement",
            postHeader: item.data.postHeader,
            postAuthor: item.data.postAuthor || "RxC Team",
            series: item.data.series || [],
          })),
        collectionApi
          .getFilteredByGlob("src/site/updates/blog/*")
          .map((item) => ({
            url: item.url,
            date: item.data.date,
            readableDate: readableDate(item.data.date),
            title: item.data.title,
            postType: "Blog Post",
            postHeader: item.data.postHeader,
            postAuthor: item.data.postAuthor || "RxC Team",
            series: item.data.series || [],
          })),
        collectionApi
          .getFilteredByGlob("src/site/updates/videos/*")
          .map((item) => ({
            url: item.url,
            date: item.data.date,
            readableDate: readableDate(item.data.date),
            title: item.data.title,
            postType: "Video",
            postHeader: item.data.postHeader,
            postAuthor: item.data.postAuthor || "RxC Team",
            series: seriesOf(item.data.series),
            videoId: item.data.videoId,
            description: item.data.description || "",
          })),
        libraryData.map((item) => ({
          ...item,
          readableDate: readableDate(item.date),
        })),
        papersData.map((item) => ({
          ...item,
          readableDate: readableDate(item.date),
        })),
        (await fetchPodcastsReplayed()).map((item) => ({
          ...item,
          feedUrl: item.url,
          url: listenLink(item.title),
          spotify: SPOTIFY_SHOW,
          readableDate: readableDate(item.date),
        })),
        (await fetchPodcastsRadicalxchanges()).map((item) => ({
          ...item,
          feedUrl: item.url,
          url: listenLink(item.title),
          spotify: SPOTIFY_SHOW,
          readableDate: readableDate(item.date),
        }))
      )
      .sort((a, b) => {
        if (a.date < b.date) {
          return 1;
        } else {
          return -1;
        }
      });

    return all;
  }

  // One archive, grouped by year, each item tagged with a filter kind.
  config.addCollection("archiveByYear", async (collectionApi) => {
    const all = await buildMediaAll(collectionApi);
    const kindOf = (item) => {
      if (item.postType === "Blog Post") return "blog";
      if (item.postType === "Announcement") return "announcement";
      if (item.postType === "Paper" || item.postType === "Library") return "paper";
      if (item.postType === "Podcast") return "podcast";
      if (item.postType === "Video") return (item.series || []).includes("Salon") ? "salon" : "video";
      return "other";
    };
    const years = new Map();
    for (const item of all) {
      const y = String(item.date || "").slice(0, 4) || "Undated";
      if (!years.has(y)) years.set(y, []);
      years.get(y).push({ ...item, kind: kindOf(item) });
    }
    return [...years.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([year, items]) => ({ year, items }));
  });

  // Flat, newest-first list for the homepage.
  config.addCollection("latest", async (collectionApi) => {
    const all = await buildMediaAll(collectionApi);
    const kindOf = (item) => {
      if (item.postType === "Blog Post") return "blog";
      if (item.postType === "Announcement") return "announcement";
      if (item.postType === "Paper" || item.postType === "Library") return "paper";
      if (item.postType === "Podcast") return "podcast";
      if (item.postType === "Video") return (item.series || []).includes("Salon") ? "salon" : "video";
      return "other";
    };
    const items = all.map((i) => ({ ...i, kind: kindOf(i) })).filter((i) => i.kind !== "other");
    const lead = items.find((i) => i.kind === "salon") || items.find((i) => i.videoId) || null;
    const list = items.filter((i) => i !== lead && i.kind !== "video").slice(0, 4);
    return { lead, list };
  });

  config.addCollection("media", async (collectionApi) => {
    const all = await buildMediaAll(collectionApi);
    // Create filtered collections
    const blog = all.filter((item) => item.postType === "Blog Post");
    const papers = all.filter((item) => item.postType === "Paper");
    const announcements = all.filter(
      (item) => item.postType === "Announcement"
    );
    const podcastsVideos = all.filter(
      (item) => item.postType === "Podcast" || item.postType === "Video"
    );

    // Paginate the collections
    // Thank you to this genius https://github.com/11ty/eleventy/issues/332
    const PAGE_SIZE = 16;
    const paginated = [].concat(
      lodashChunk(all, PAGE_SIZE).map((chunk, index, arr) => ({
        filter: "all",
        pageNumber: index,
        items: chunk,
        hasPrevious: index > 0,
        hasNext: index < arr.length - 1,
      })),
      lodashChunk(blog, PAGE_SIZE).map((chunk, index, arr) => ({
        filter: "blog",
        pageNumber: index,
        items: chunk,
        hasPrevious: index > 0,
        hasNext: index < arr.length - 1,
      })),
      lodashChunk(papers, PAGE_SIZE).map((chunk, index, arr) => ({
        filter: "papers",
        pageNumber: index,
        items: chunk,
        hasPrevious: index > 0,
        hasNext: index < arr.length - 1,
      })),
      lodashChunk(announcements, PAGE_SIZE).map((chunk, index, arr) => ({
        filter: "announcements",
        pageNumber: index,
        items: chunk,
        hasPrevious: index > 0,
        hasNext: index < arr.length - 1,
      })),
      lodashChunk(podcastsVideos, PAGE_SIZE).map((chunk, index, arr) => ({
        filter: "podcastsVideos",
        pageNumber: index,
        items: chunk,
        hasPrevious: index > 0,
        hasNext: index < arr.length - 1,
      }))
    );

    return paginated;
  });

  // Pass through static assets
  // src/site/images is copied through its own pipeline (see package.json)
  config.addPassthroughCopy("./src/site/assets");
  config.addPassthroughCopy("./src/site/fonts");
  config.addPassthroughCopy("./src/site/files");
  config.addPassthroughCopy("./src/site/js");
  config.addPassthroughCopy("./src/site/_redirects");
  config.addPassthroughCopy("./src/site/_headers");

  // Optimize HTML
  config.addTransform("posthtml", async function (content, outputPath) {
    if (outputPath.endsWith(".html")) {
      const { html } = await posthtml([
        require("posthtml-alt-always")(),
        require("posthtml-link-noreferrer")(),
        require("htmlnano")({
          minifySvg: false,
        }),
      ]).process(content);

      if (isDev) {
        return beautifyHtml(html, { indent_size: 2 });
      } else {
        return html;
      }
    }
    return content;
  });

  // Browsersync to serve 404
  config.setBrowserSyncConfig({
    callbacks: {
      ready: function (err, browserSync) {
        const content_404 = fs.readFileSync("./dist/404.html");

        browserSync.addMiddleware("*", (req, res) => {
          res.write(content_404);
          res.end();
        });
      },
    },
  });

  return {
    dir: {
      input: "src/site",
      output: "dist",
    },
    templateFormats: ["njk", "11ty.js", "md", "pdf"],
  };
};
