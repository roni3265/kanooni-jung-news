import fs from "node:fs";

const read = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
const cats = read("./src/_data/categories.json");
const states = read("./src/_data/states.json");
const catMap = Object.fromEntries(cats.map(c => [c.slug, c]));
const stateMap = Object.fromEntries(states.map(s => [s.slug, s]));

const IST = { timeZone: "Asia/Kolkata" };

export default function (eleventyConfig) {
  // ---- files jo seedhe copy honge ----
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("src/uploads");

  // ---- collections ----
  eleventyConfig.addCollection("articles", api =>
    api.getFilteredByGlob("src/articles/*.md").sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addCollection("videos", api =>
    api.getFilteredByGlob("src/videos/*.md").sort((a, b) => b.date - a.date)
  );

  // ---- global ----
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  // ---- filters ----
  const f = (n, fn) => eleventyConfig.addFilter(n, fn);
  f("take", (arr, n, offset = 0) => (arr || []).slice(offset, offset + n));
  f("byCategory", (arr, slug) => (arr || []).filter(a => a.data.category === slug));
  f("byState", (arr, slug) => (arr || []).filter(a => a.data.state === slug));
  f("byGroup", (arr, group) => (arr || []).filter(a => catMap[a.data.category]?.group === group));
  f("flag", (arr, key) => (arr || []).filter(a => a.data[key]));
  f("related", (arr, cat, url, n) => (arr || []).filter(a => a.data.category === cat && a.url !== url).slice(0, n));
  f("without", (arr, item) => (arr || []).filter(a => !item || a.url !== item.url));
  f("withVideo", arr => (arr || []).filter(a => a.data.yt));
  f("shorts", arr => (arr || []).filter(v => v.data.short));
  f("longVideos", arr => (arr || []).filter(v => !v.data.short));
  f("catName", slug => catMap[slug]?.name || slug);
  f("stateName", slug => stateMap[slug]?.name || slug);
  f("isoDate", d => new Date(d).toISOString());
  f("hiDate", d => new Date(d).toLocaleDateString("hi-IN", { ...IST, day: "numeric", month: "long", year: "numeric" }));
  f("hiTime", d => new Date(d).toLocaleTimeString("hi-IN", { ...IST, hour: "numeric", minute: "2-digit", hour12: true }));
  f("rssDate", d => new Date(d).toUTCString());
  f("abs", (url, site) => (/^https?:/.test(url) ? url : site.url.replace(/\/$/, "") + url));
  f("jsonStr", s => JSON.stringify(String(s ?? "")));
  f("trending", arr => {
    const t = (arr || []).filter(a => a.data.trending);
    const rest = (arr || []).filter(a => !a.data.trending);
    return [...t, ...rest].slice(0, 6);
  });
  f("tagList", t => (typeof t === "string" ? t.split(",") : t || []).map(x => x.trim()).filter(Boolean));

  return {
    dir: { input: "src", includes: "_includes", output: "_site" },
    markdownTemplateEngine: false, // khabar ke text me {{ }} aaye to bhi site na toote
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"]
  };
}
