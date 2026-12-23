import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

// Loaded before each test file (see "test" in package.json). Lets Node run the
// site's own modules, and replaces the packages that reach the outside world
// with tests/outside.mjs: the tests never touch Sanity, Firebase or SMTP.

const OUTSIDE = new URL("./outside.mjs", import.meta.url).href;
const REPLACED = new Set([
  "sanity",
  "next-sanity",
  "nodemailer",
  "firebase/app",
  "firebase/firestore/lite",
]);

process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "test";
process.env.SANITY_API_WRITE_TOKEN = "test";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL?.includes("/node_modules/")) return nextResolve(specifier, context);
    if (REPLACED.has(specifier)) return { url: OUTSIDE, shortCircuit: true };
    if (specifier === "next/server") return nextResolve("next/server.js", context);

    // What Next.js does: "@/" is the project root, ".js" may be left out.
    let url;
    if (specifier.startsWith("@/")) url = new URL(`../${specifier.slice(2)}`, import.meta.url);
    else if (specifier.startsWith(".")) url = new URL(specifier, context.parentURL);
    if (url && !existsSync(url)) url.pathname += ".js";
    return nextResolve(url ? url.href : specifier, context);
  },
});
