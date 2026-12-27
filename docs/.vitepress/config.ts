import { defineConfig } from "vitepress";
import modules from "./api-sidebar.json";

export default defineConfig({
  lang: "en",
  title: "rockfaker",
  description: "Seeded fake data for development and tests, with a musical identity.",
  cleanUrls: true,
  // Light first; dark is one click away.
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
      { text: "API", link: "/api/" },
      { text: "Reference", link: "/reference/people" },
      { text: "Playground", link: "/playground" },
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
          { text: "Upgrading to 2.0", link: "/guide/upgrading" },
        ],
      },
      {
        text: "Topics",
        collapsed: false,
        items: [
          { text: "People and bands", link: "/reference/people" },
          { text: "Users and addresses", link: "/reference/users" },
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
