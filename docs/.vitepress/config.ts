import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "en",
  title: "rockfaker",
  description: "Seeded fake data for development and tests, with a musical identity.",
  cleanUrls: true,
  // Light first, as in Resotone; dark is one click away.
  appearance: { initialValue: "light" },
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/pick.svg" }],
    ["meta", { name: "theme-color", content: "#1b1a2e" }],
  ],
  sitemap: { hostname: "https://rockfaker.dev" },
  themeConfig: {
    logo: "/pick.svg",
    search: { provider: "local" },
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "Reference", link: "/reference/people" },
      { text: "Playground", link: "/playground" },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "Seeds, locales and composing", link: "/guide/concepts" },
          { text: "Fixtures and HTTP mocks", link: "/guide/fixtures" },
          { text: "MCP server", link: "/guide/mcp" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "People and bands", link: "/reference/people" },
          { text: "Catalog and industry", link: "/reference/catalog" },
          { text: "Gear", link: "/reference/gear" },
          { text: "Music shop", link: "/reference/shop" },
          { text: "Gigs and tours", link: "/reference/gigs" },
          { text: "Fans and community", link: "/reference/fans" },
          { text: "Time and handles", link: "/reference/time" },
          { text: "Places and intranet", link: "/reference/places" },
          { text: "Education", link: "/reference/education" },
          { text: "World (real names)", link: "/reference/world" },
        ],
      },
      { text: "Playground", link: "/playground" },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/30Blackbirds/rockfaker" }],
    footer: { message: "MIT licensed. Turn it up to eleven.", copyright: "30Blackbirds" },
  },
});
