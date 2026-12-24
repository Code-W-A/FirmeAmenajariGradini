// PurgeCSS for the site's own stylesheets and for Bootstrap, which the theme
// imports whole. Other packages' stylesheets stay as they are: the class names
// of Sanity Studio appear nowhere in the project's files.
const purgecss = require("@fullhuman/postcss-purgecss");

const PACKAGE = /[\\/]node_modules[\\/](?!bootstrap[\\/])/;

module.exports = (options) => {
  const { OnceExit } = purgecss(options);
  return {
    postcssPlugin: "purge-site",
    OnceExit(root, helpers) {
      if (!PACKAGE.test(root.source?.input.file)) return OnceExit(root, helpers);
    },
  };
};
module.exports.postcss = true;
