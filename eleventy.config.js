import "dotenv/config";
import markdownIt from "markdown-it";

// html:false so raw HTML inside the markdown is escaped, not rendered
const md = markdownIt({ html: false, linkify: true, typographer: true });

export default function (eleventyConfig) {
  eleventyConfig.addFilter("markdown", (str) => md.render(str ?? ""));
  eleventyConfig.addPassthroughCopy({
    "node_modules/bootstrap/dist/css/bootstrap.min.css": "assets/bootstrap.min.css",
    "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js": "assets/bootstrap.bundle.min.js",
  });
  eleventyConfig.addPassthroughCopy({ "src/assets/theme.css": "assets/theme.css" });
  return {
    pathPrefix: process.env.PATH_PREFIX || "/",
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
