import { defineConfig } from "vitepress";
import modules from "./api-sidebar.json";

const SITE = "https://rockfaker.dev";
const IMAGE = `${SITE}/social.png`;

/** The public address of a page, as the sitemap writes it. */
const urlOf = (relativePath: string) => `${SITE}/${relativePath.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "")}`;

export default defineConfig({
  lang: "en",
  title: "rockfaker",
  description: "Seeded fake data for JavaScript and TypeScript tests and demos, with a musical twist.",
  cleanUrls: true,
  // Light first; dark is one click away.
  appearance: { initialValue: "light" },
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/pick.svg" }],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
    ["meta", { name: "theme-color", content: "#1b1a2e" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "rockfaker" }],
    ["meta", { property: "og:image", content: IMAGE }],
    ["meta", { property: "og:image:width", content: "1280" }],
    ["meta", { property: "og:image:height", content: "640" }],
    ["meta", { property: "og:image:alt", content: "rockfaker: seeded fake data for JavaScript and TypeScript" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
  ],
  sitemap: { hostname: SITE },
  // Right after a release CHANGELOG.md has an empty "Unreleased" section; leave that heading out.
  markdown: {
    config(md) {
      md.core.ruler.push("empty-unreleased", ({ tokens }) => {
        const at = tokens.findIndex((t, i) => t.tag === "h2" && tokens[i + 1]?.content === "[Unreleased]");
        if (at !== -1 && tokens[at + 3]?.tag === "h2") tokens.splice(at, 3);
      });
    },
  },
  // Canonical address and share tags differ per page.
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound) return [["meta", { name: "robots", content: "noindex" }]];
    const url = urlOf(pageData.relativePath);
    const head: [string, Record<string, string>, string?][] = [
      ["link", { rel: "canonical", href: url }],
      ["meta", { property: "og:url", content: url }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
    ];
    if (pageData.relativePath === "index.md") {
      const software = {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: "rockfaker",
        description,
        url,
        codeRepository: "https://github.com/30Blackbirds/rockfaker",
        programmingLanguage: "TypeScript",
        runtimePlatform: "Node.js, Bun, browser",
        license: "https://opensource.org/license/mit",
        isAccessibleForFree: true,
      };
      head.push(["script", { type: "application/ld+json" }, JSON.stringify(software)]);
    }
    return head;
  },
  themeConfig: {
    logo: "/pick.svg",
    search: { provider: "local" },
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "API", link: "/api/" },
      { text: "Reference", link: "/reference/people" },
      { text: "Playground", link: "/playground" },
      { text: "Changelog", link: "/changelog" },
    ],
    sidebar: [
      {
        text: "Guide",
        collapsed: false,
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "Usage", link: "/guide/usage" },
          { text: "Localization", link: "/guide/localization" },
          { text: "Seeds and composing", link: "/guide/concepts" },
          { text: "Unique values", link: "/guide/unique" },
          { text: "Fixtures and HTTP mocks", link: "/guide/fixtures" },
          { text: "Set up Mockoon", link: "/guide/mockoon" },
          { text: "MCP server", link: "/guide/mcp" },
          { text: "Command line", link: "/guide/cli" },
          { text: "Upgrading to 3.8", link: "/guide/upgrading" },
          { text: "Changelog", link: "/changelog" },
          { text: "rockfaker and Faker", link: "/guide/faker-alternative" },
        ],
      },
      {
        text: "Topics",
        collapsed: false,
        items: [
          { text: "People and bands", link: "/reference/people" },
          { text: "Users and addresses", link: "/reference/users" },
          { text: "Basic values", link: "/reference/primitives" },
          { text: "Companies", link: "/reference/company" },
          { text: "Messages", link: "/reference/messages" },
          { text: "Events", link: "/reference/events" },
          { text: "Linked data", link: "/reference/workspace" },
          { text: "Catalog and industry", link: "/reference/catalog" },
          { text: "Gear", link: "/reference/gear" },
          { text: "Music shop", link: "/reference/shop" },
          { text: "Music business", link: "/reference/business" },
          { text: "Gigs and tours", link: "/reference/gigs" },
          { text: "Fans and community", link: "/reference/fans" },
          { text: "Time and handles", link: "/reference/time" },
          { text: "Places and intranet", link: "/reference/places" },
          { text: "Education", link: "/reference/education" },
          { text: "World", link: "/reference/world" },
        ],
      },
      {
        text: "API",
        collapsed: false,
        items: [
          { text: "Overview", link: "/api/" },
          { text: "Faker", link: "/api/faker" },
          { text: "Engine", link: "/api/engine" },
          { text: "Modules", collapsed: false, items: modules },
        ],
      },
      {
        text: "Project",
        collapsed: false,
        items: [
          { text: "Playground", link: "/playground" },
          { text: "Contributing", link: "/about/contributing" },
          { text: "Data sources", link: "/about/data" },
        ],
      },
    ],
    outline: { level: [2, 3] },
    socialLinks: [{ icon: "github", link: "https://github.com/30Blackbirds/rockfaker" }],
    footer: {
      message: "MIT licensed. Turn it up to eleven.",
      copyright: 'Part of <a href="https://github.com/30Blackbirds">30Blackbirds</a>',
    },
  },
});
