export default {
  layout: "article.njk",
  isArticle: true,
  eleventyComputed: {
    permalink: data => `/${data.category}/${data.page.fileSlug}/`
  }
};
