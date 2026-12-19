# [![Context.dev Convex Component](https://raw.githubusercontent.com/context-dot-dev/convex-component/main/docs/assets/context-dev-convex.png)](https://www.context.dev/)

<p align="center">
  <a href="https://www.convex.dev/components/context-dot-dev/convex"><img alt="Convex Component" src="https://www.convex.dev/components/badge/context-dot-dev/convex"></a>
</p>

<p align="center">
  <a href="https://link.context.dev/linkedingh"><picture><source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Follow_us_on_LinkedIn-0A66C2.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=ri:FaLinkedin"><img alt="Follow us on LinkedIn" src="https://shieldcn.dev/badge/Follow_us_on_LinkedIn-0A66C2.svg?size=xs&amp;logoColor=fff&amp;logo=ri:FaLinkedin"></picture></a>
  <a href="https://link.context.dev/xgh"><picture><source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Follow_us_on_X-000000.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=x"><img alt="Follow us on X" src="https://shieldcn.dev/badge/Follow_us_on_X-000000.svg?size=xs&amp;logoColor=fff&amp;logo=x"></picture></a>
  <a href="https://link.context.dev/contextgh"><picture><source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Visit_Context.dev-2563EB.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=data:image/svg%2Bxml;base64%2CPHN2ZyB2aWV3Qm94PSIwIDAgNzcyLjMyIDUzMS4yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODcuNTYsMEg3NDUuMjZBMjcuMDYsMjcuMDYsMCwwLDEsNzcyLjMyLDI3LjA2VjQ4NC43N0EyNy4wNiwyNy4wNiwwLDAsMSw3NDUuMjYsNTExLjgzSDI4NC41MUEyNC4wMSwyNC4wMSwwLDAsMSwyNjAuNSw0ODcuODJWMjcuMDZBMjcuMDYsMjcuMDYsMCwwLDEsMjg3LjU2LDBaTTI2MC41LDM1OC4yOGExNTMuNTUsMTUzLjU1LDAsMSwwLDMwNy4xLDBhMTUzLjU1LDE1My41NSwwLDEsMCwtMzA3LjEsMFoiLz48Y2lyY2xlIGN4PSIxNTMuNTUiIGN5PSIzNzcuNjQiIHI9IjE1My41NSIvPjwvc3ZnPg%3D%3D"><img alt="Visit Context.dev" src="https://shieldcn.dev/badge/Visit_Context.dev-2563EB.svg?size=xs&amp;logoColor=fff&amp;logo=data:image/svg%2Bxml;base64%2CPHN2ZyB2aWV3Qm94PSIwIDAgNzcyLjMyIDUzMS4yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODcuNTYsMEg3NDUuMjZBMjcuMDYsMjcuMDYsMCwwLDEsNzcyLjMyLDI3LjA2VjQ4NC43N0EyNy4wNiwyNy4wNiwwLDAsMSw3NDUuMjYsNTExLjgzSDI4NC41MUEyNC4wMSwyNC4wMSwwLDAsMSwyNjAuNSw0ODcuODJWMjcuMDZBMjcuMDYsMjcuMDYsMCwwLDEsMjg3LjU2LDBaTTI2MC41LDM1OC4yOGExNTMuNTUsMTUzLjU1LDAsMSwwLDMwNy4xLDBhMTUzLjU1LDE1My41NSwwLDEsMCwtMzA3LjEsMFoiLz48Y2lyY2xlIGN4PSIxNTMuNTUiIGN5PSIzNzcuNjQiIHI9IjE1My41NSIvPjwvc3ZnPg%3D%3D"></picture></a>
</p>

Call the [Context.dev](https://context.dev) API from your Convex actions. This component wraps the Context.dev REST API with typed helpers and isolated component actions—no data is stored in Convex.

## Prerequisites

- A Convex app ([get started](https://docs.convex.dev/get-started))
- A [Context.dev API key](https://context.dev)

## Install

```sh
npm install @context-dot-dev/convex
```

## Setup

Add the component to your Convex app config and wire your API key through component env:

```ts
import contextDev from "@context-dot-dev/convex/convex.config.js";
import { defineApp } from "convex/server";
import { v } from "convex/values";

const app = defineApp({
  env: {
    CONTEXT_DEV_API_KEY: v.string(),
  },
});

app.use(contextDev, {
  env: {
    CONTEXT_DEV_API_KEY: app.env.CONTEXT_DEV_API_KEY,
  },
});

export default app;
```

Set `CONTEXT_DEV_API_KEY` on your Convex deployment:

```sh
npx convex env set CONTEXT_DEV_API_KEY your_api_key_here
npx convex dev
```

## Usage

### Typed helper client (recommended)

Create a shared client and call it from your actions:

```ts
import { ContextDev } from "@context-dot-dev/convex";
import { v } from "convex/values";

import { components } from "./_generated/api.js";
import { action } from "./_generated/server.js";

const contextDev = new ContextDev(components.contextDev);

export const brand = action({
  args: { domain: v.string() },
  handler: async (ctx, args) => {
    return await contextDev.retrieveBrand(ctx, {
      params: { domain: args.domain },
    });
  },
});

export const scrapeMarkdown = action({
  args: { url: v.string() },
  handler: async (ctx, args) => {
    return await contextDev.scrapeMarkdown(ctx, {
      params: { url: args.url },
    });
  },
});
```

### Direct component actions

You can also call component actions directly with `ctx.runAction`:

```ts
import { v } from "convex/values";

import { components } from "./_generated/api.js";
import { action } from "./_generated/server.js";

export const brand = action({
  args: { domain: v.string() },
  handler: async (ctx, args) => {
    return await ctx.runAction(components.contextDev.brand.retrieve, {
      params: { domain: args.domain },
    });
  },
});
```

## API reference

GET endpoints take `params`. POST endpoints take `body` and may also take `params` when the operation defines query parameters. Responses are validated as JSON before being returned to your function.

### Helper methods

| Method | Description |
| --- | --- |
| `scrapeHtml` | Scrape a URL and return raw HTML |
| `scrapeMarkdown` | Scrape a URL and return Markdown |
| `scrapeImages` | Extract image references from a page |
| `crawlSitemap` | Crawl a domain sitemap |
| `crawl` | Crawl a site and return Markdown pages |
| `extract` | Crawl pages and extract structured data from a JSON schema |
| `search` | Search the web with optional filters and Markdown extraction |
| `competitors` | Find direct competitors for a domain |
| `styleguide` | Extract colors, typography, and design system details |
| `fonts` | Extract font usage and font asset links |
| `screenshot` | Capture a website screenshot |
| `retrieveBrand` | Retrieve full brand data by domain |
| `retrieveBrandByName` | Retrieve brand data by company name |
| `retrieveBrandByEmail` | Retrieve brand data from a business email |
| `retrieveBrandByTicker` | Retrieve brand data by stock ticker |
| `retrieveBrandByIsin` | Retrieve brand data by ISIN |
| `identifyBrandFromTransaction` | Identify a brand from transaction text |
| `retrieveSimplifiedBrand` | Retrieve a smaller brand payload |
| `prefetchBrand` | Queue brand prefetching by domain |
| `prefetchBrandByEmail` | Queue brand prefetching by email |
| `retrievePerson` | Retrieve a person profile from supported identifiers |
| `retrieveNaics` | Classify a company into NAICS codes |
| `retrieveSic` | Classify a company into SIC codes |
| `aiQuery` | Extract custom AI-defined datapoints from a website |
| `extractProduct` | Extract product data from a product page URL |
| `extractProducts` | Extract product listings from a domain or URL |

### Component action groups

Raw component actions are available under:

- `components.contextDev.brand`
- `components.contextDev.web`
- `components.contextDev.ai`
- `components.contextDev.industry`
- `components.contextDev.people`

Argument and response types are inferred from the Context.dev OpenAPI spec, so your editor will autocomplete `params` and `body` fields.

## Caching

This component does not persist data in Convex. Context.dev caching is controlled through API parameters such as `maxAgeMs` on individual requests.

## Learn more

- [Context.dev documentation](https://docs.context.dev)
- [Convex components](https://docs.convex.dev/components)
