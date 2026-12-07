# AblePath

An online shop for accessibility products: magnifiers, talking devices, mobility and daily living aids. I designed it in Figma and built it in React, with accessibility as the main focus rather than an add-on.

This is a **portfolio demo**. There is no backend: signing in, placing orders and payments are simulated in the browser and nothing is sent or charged.

![AblePath homepage](docs/homepage.jpg)

## What you can do

- Shop by need (Vision, Mobility, Daily living), then narrow down by task, like reading or using screens
- Search products, filter and sort a category, and load more results
- Add to cart, change quantities, and go through checkout (use the test card `4242 4242 4242 4242`)
- Save products to a wishlist
- Answer a few questions in "Find what fits you" to get suggested products
- Create an account, sign in, and see sample orders, details and addresses
- Read buying guides and write a product review

The cart, wishlist, account and preferences are kept in `localStorage`, so they survive a reload.

## Accessibility

The accessibility preferences panel lets people change the site to suit them:

- Light, dark, high contrast or match-my-device theme
- Larger text and wider line spacing
- Underlined links, an easier-to-read font, and paused animations

Other things I paid attention to:

- Everything works with a keyboard, with a clear focus ring on every control
- Focus moves to the page heading on every page change, so screen readers announce the new page
- Menus, the cart drawer and dialogs handle focus properly and close with Escape
- Forms show an error summary that links to each field, with hints and errors connected to the inputs
- Status messages (added to cart, signed out, results found) are announced with live regions
- Colours meet WCAG AA contrast in every theme
- Layouts hold up on phone screens and with the largest text setting

Every page was scanned with [axe-core](https://github.com/dequelabs/axe-core) in each theme and at phone and desktop sizes, with no violations. Automated tools only catch part of the problems, so I'm also testing with a screen reader.

## Built with

- React 19 and React Router
- Redux Toolkit for the cart, wishlist, account and preferences
- Tailwind CSS 4, with colour tokens for each theme
- Vite
- ESLint and Prettier

## Running it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Other scripts:

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `npm run build`   | Builds the site into `dist/`   |
| `npm run preview` | Serves the built site          |
| `npm run lint`    | Checks the code with ESLint    |
| `npm run format`  | Formats the code with Prettier |

## Project structure

```
src/
  components/   layout (header, menus, footer, cart), sections, cards, forms, ui
  pages/        one file per page, plus account/ and info/
  data/         products, categories, guides and page text as JSON
  store/        Redux slices and localStorage saving
  utils/        small helpers (search, email check, product finder)
```

Products and categories live in `src/data`, so adding a product is a JSON change. A category with no products shows as "Coming soon" until one is added.

## Deploying

It's a single-page app, so the host has to send every URL to `index.html`, otherwise reloading a page like `/vision` gives a 404. On Netlify that's a `_redirects` file in `public/` with `/* /index.html 200`. On Vercel it's a rewrite in `vercel.json`.
