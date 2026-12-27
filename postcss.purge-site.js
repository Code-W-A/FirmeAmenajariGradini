// PurgeCSS for the site's own stylesheets and for Bootstrap, which the theme
// imports whole. Other packages' stylesheets stay as they are: the class names
// of Sanity Studio appear nowhere in the project's files.
const fs = require("fs");
const path = require("path");
const purgecss = require("@fullhuman/postcss-purgecss");

const PACKAGE = /[\\/]node_modules[\\/](?!bootstrap[\\/])/;

module.exports = (options) => {
  const { OnceExit } = purgecss(options);
  // PurgeCSS does not say which files it reads. Without this list a build that
  // starts from a kept cache (Vercel keeps one) misses the classes that were
  // added since, because the stylesheet itself has not changed.
  const folders = options.content
    .map((pattern) => pattern.split("/**/"))
    .map(([dir, glob]) => ({ dir: path.resolve(dir), glob: `**/${glob}` }))
    .filter(({ dir }) => fs.existsSync(dir));

  return {
    postcssPlugin: "purge-site",
    OnceExit(root, helpers) {
      if (PACKAGE.test(root.source?.input.file)) return;
      for (const folder of folders) {
        helpers.result.messages.push({
          type: "dir-dependency",
          plugin: "purge-site",
          parent: helpers.result.opts.from,
          ...folder,
        });
      }
      return OnceExit(root, helpers);
    },
  };
};
module.exports.postcss = true;
