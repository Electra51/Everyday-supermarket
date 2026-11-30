# Everyday Supermarket — Modern Storefront

A production-style e-commerce frontend built with **React, TypeScript, Vite, Ant Design, React Router and TanStack Query**. It began as a small Create React App practice project and has been migrated and redesigned into a polished portfolio application.

Product data is provided by [DummyJSON](https://dummyjson.com). There is no custom backend, database, authentication server or payment integration.

## Preview

| Home                                           | Catalogue                                                |
| ---------------------------------------------- | -------------------------------------------------------- |
| ![Homepage](docs/screenshots/home-desktop.png) | ![Product listing](docs/screenshots/listing-desktop.png) |

| Product detail                                          | Mobile                                                                           |
| ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![Product detail](docs/screenshots/product-desktop.png) | <img src="docs/screenshots/home-mobile.png" alt="Mobile homepage" width="300" /> |

## Performance

Verified with Lighthouse 13 against the **production build**, served with compression (`npx serve -s dist -l 3000`) on mobile emulation with simulated throttling:

| Page               |   Score |   FCP |   LCP |    TBT |   CLS |
| ------------------ | ------: | ----: | ----: | -----: | ----: |
| Home (mobile)      |  **96** | 0.8 s | 0.8 s | 220 ms |  0.02 |
| Home (desktop)     | **100** | 0.2 s | 0.2 s |   0 ms | 0.004 |
| Catalogue (mobile) | **≈70** | 0.8 s | 4.8 s | 540 ms |     0 |
| Cart (mobile)      | **≈70** | 0.8 s | 4.5 s | 500 ms |     0 |

The entry route ships **without antd**: the header, search, navigation, product cards, toast and landing page are lightweight custom components. Ant Design and its theme are code-split into a chunk that loads only when a commerce route or the mobile drawer needs them. Fonts are self-hosted (no render-blocking Google Fonts request), the React Router production bundle is used, first-row images are eager/high priority, and lazy routes reserve enough height to avoid footer layout shifts. The catalogue and cart score lower because antd's Select/Pagination/Drawer/Form load on demand together with live API data. Scores vary with machine, network and Lighthouse version.

### Auditing performance correctly

- **Do not audit `npm run dev`.** Vite dev serves unminified modules with HMR — in this project Lighthouse measured 97 requests / 21.7 MB and a score of 11. That is expected for a dev server and says nothing about the shipped app.
- Build and serve a production bundle:
  ```bash
  npm run build
  npx serve -s dist -l 3000
  ```
  Then run Lighthouse at `http://localhost:3000` in an **incognito window**.
- `npm run preview` also serves the production build, but it does not compress assets; Lighthouse will over-report transfer sizes.
- The "stored data in IndexedDB" warning is about the browser profile, not this app: the storefront stores only its cart in `localStorage` and uses no IndexedDB. Use a fresh profile or the Lighthouse CLI (which uses a clean temporary profile).

## Highlights

- **Performance-first entry route** — 96 mobile / 100 desktop in the production Lighthouse run; antd is deferred to the routes that need it.
- **Modern storefront design** — warm neutral surfaces, editorial serif headings, restrained indigo accent, consistent spacing, subtle borders and shadows.
- **Fully responsive** — dedicated mobile navigation, a mobile filter drawer, and a product grid that adapts from four columns to two.
- **Live catalogue** — server-side pagination, sorting, category filtering, search with debounced suggestions, and related products.
- **Complete shopping flow** — product detail galleries, quantity selection, a persistent cart, order summary and a clearly labelled demo checkout.
- **Robust data layer** — a typed `fetch` client, typed services, TanStack Query caching, loading skeletons, error recovery and empty states.
- **Accessible by default** — skip link, semantic landmarks, focus-visible styles, labelled icon buttons, keyboard-operable search suggestions, and alt text. axe-core reports 0 WCAG A/AA violations on the home, catalogue, detail, cart, search popup and mobile navigation.
- **Strict TypeScript** — `strict`, `noUncheckedIndexedAccess`, no `any`, and clearly separated types for listings, product detail, carts and API responses.

## Tech stack

| Concern      | Choice                                          |
| ------------ | ----------------------------------------------- |
| UI           | React 19, Ant Design 6                          |
| Build tool   | Vite 8                                          |
| Language     | TypeScript 7 (strict)                           |
| Routing      | React Router 7 (data router)                    |
| Server state | TanStack Query 5                                |
| Client state | Zustand 5 with `persist`                        |
| Icons        | Lucide React (no separate icon-font dependency) |
| Linting      | oxlint (the current Vite template default)      |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript project build (no emit)
npm run lint       # oxlint
```

Requires Node 20.19+ (Node 24 recommended).

## Architecture

```
src/
├── api/            # HTTP transport: base URL, ApiError, query-string helper
├── assets/         # Brand assets
├── components/
│   ├── cart/       # Cart lines, order summary, checkout drawer, hydration
│   ├── common/     # Native actions, price, rating, breadcrumbs, toast, stepper
│   ├── layout/     # Header, footer, brand, search, nav dropdown, mobile nav
│   └── product/    # Cards, grid, gallery/details, image, filters, skeletons
├── constants/      # App copy, pagination, sorting, navigation, query keys
├── hooks/          # Query hooks, debouncing, cart totals, document title
├── layouts/        # Root layout (header, outlet, footer, scroll restoration)
├── pages/          # Home, listing/search, detail, cart, 404, route error
├── routes/         # Data router; home eager, antd pages lazy
├── services/       # Typed domain services for products and carts
├── store/          # Zustand cart store
├── styles/         # Global reset, design tokens, utilities
├── theme/          # Ant Design theme tokens + AntdTheme route wrapper
├── types/          # API, product and cart types
└── utils/          # Formatting, pricing, category labels, URL params
```

UI components never call `fetch` directly. Data flows through `services → TanStack Query hooks → components`, and cart state lives in a persisted Zustand store.

## Routes

| Route                     | Description                                           |
| ------------------------- | ----------------------------------------------------- |
| `/`                       | Homepage: hero, categories, top-rated products        |
| `/products`               | Full catalogue with sorting, filters and pagination   |
| `/category/:categorySlug` | Catalogue filtered by a live DummyJSON category       |
| `/search?q=…`             | Search results with the same sort/pagination controls |
| `/product/:productId`     | Product detail, gallery and related products          |
| `/cart`                   | Cart, order summary and demo checkout                 |
| `*`                       | Not-found page                                        |

## API usage

All calls target `https://dummyjson.com`:

- `GET /products?limit&skip&select&sortBy&order`
- `GET /products/category/{category}?limit&skip&sortBy&order`
- `GET /products/search?q&limit&skip&sortBy&order`
- `GET /products/{id}`
- `GET /products/category-list`
- `GET /carts/1`
- `POST /carts/add`
- `GET /carts/user/{userId}` (typed service kept available; not currently rendered)

Pagination is always derived from the current page and page size — `limit` and `skip` are never hardcoded. The category list drives the header navigation and the sidebar, so no category is hardcoded into the UI.

## Cart behaviour and DummyJSON limitations

- The cart is seeded **once** from `/carts/1` and then persisted in `localStorage` (`family-supermarket-cart-v1`).
- Adding a product calls `POST /carts/add`, but DummyJSON only **simulates** the mutation. Quantity changes and removals are therefore handled in the client store, which remains the source of truth. The cart page explains this to the user.
- Checkout is a demo: it validates the form, shows a confirmation, clears the cart, and explicitly states that no payment or order was processed.
- A **price-range filter is intentionally omitted**: DummyJSON has no price-range parameter, and filtering client-side would invalidate the server-side `total` and pagination. Price sorting is supported instead.
- Contact details use the reserved `example.com` domain, and the interface states that this is a demo storefront.

## Design system

- **Palette:** warm paper `#FAF7F1`, white surfaces, ink `#1E1B16`, indigo `#40379B` (taken from the original Family Supermarket mark), muted terracotta for sale badges.
- **Type:** Fraunces for display headings, Inter for UI and body copy.
- **Shape:** 12–18px radii, pill buttons, hairline borders, one soft shadow tier.
- **Ant Design:** customised through `ConfigProvider` tokens and component overrides, plus CSS Modules for layout so the result does not read as a default antd template.
- The original colourful Family Supermarket logo is retained in the footer; the header uses a refined typographic wordmark with a leaf mark.

## Deployment

The app is a single-page application. Configure your host to rewrite unknown paths to `index.html`:

- **Netlify:** `/* /index.html 200`
- **Vercel:** framework preset **Vite** handles the SPA rewrite automatically.
- **Nginx:** `try_files $uri $uri/ /index.html;`

## Project notes

- The catalogue, detail and cart routes are lazy-loaded; the landing page is eager so there is no extra round trip for the initial route.
- The original CRA dependencies (`react-scripts`, testing-library scaffold, web-vitals, CRA manifest/icons) were removed. There is currently no test runner; type-checking, linting and the production build are the verification gates.
- Product data and imagery belong to DummyJSON and are used here for demonstration purposes.
- Fraunces and Inter are self-hosted variable fonts under the SIL Open Font License; license texts are in `public/fonts/`.
- The landing page and shared shell are antd-free. Listing, detail, cart and the mobile drawer load the antd theme/components chunk on first use.
