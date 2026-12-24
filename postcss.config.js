// Next.js default PostCSS pipeline + PurgeCSS in production builds.
// The global stylesheet bundles all of Bootstrap and the original theme
// (~530 KB); PurgeCSS keeps only the selectors used by this project.
// Classes added at runtime by libraries are safelisted below.
// DISABLE_PURGECSS=1 builds with the full stylesheet (to compare visually).
const purgecss = [
  require.resolve("./postcss.purge-site.js"),
  {
    content: [
      "./app/**/*.{js,jsx,ts,tsx}",
      "./components/**/*.{js,jsx,ts,tsx}",
      "./features/**/*.{js,jsx,ts,tsx}",
      "./context/**/*.{js,jsx,ts,tsx}",
      "./data/**/*.{js,jsx,ts,tsx}",
      "./utils/**/*.{js,jsx,ts,tsx}",
      "./lib/**/*.{js,jsx,ts,tsx}",
      "./sanity/**/*.{js,jsx,ts,tsx}",
    ],
    defaultExtractor: (content) => content.match(/[\w-/:%.]+(?<!:)/g) || [],
    safelist: {
      standard: [
        /^__/, // next/font generated classes
        /^(show|showing|hiding|fade|collapse|collapsing|active|disabled)$/,
        /^alert-/,
      ],
      deep: [/^slick/, /^pswp/, /^ql-/, /^modal-video/],
      greedy: [
        /^(modal|offcanvas|dropdown|tooltip|popover|carousel|bs-)/,
        /stricky/,
      ],
    },
  },
];

module.exports = {
  plugins: [
    "postcss-flexbugs-fixes",
    [
      "postcss-preset-env",
      {
        autoprefixer: { flexbox: "no-2009" },
        stage: 3,
        features: { "custom-properties": false },
      },
    ],
    ...(process.env.NODE_ENV === "production" && process.env.DISABLE_PURGECSS !== "1"
      ? [purgecss]
      : []),
  ],
};
