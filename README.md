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

You can open the accessibility preferences from the header and change how the site looks: dark mode, high contrast, bigger text, more space between lines, underlined links, an easier-to-read font, or no animations. The choices are remembered next time.

I also made sure that:

- you can use the whole site with only a keyboard, and always see where you are
- screen readers read out the new page title when you move to another page
- menus, the cart and pop-ups close with Escape and put you back where you were
- if a form has mistakes, they are listed at the top with links to each field
- text has enough contrast in every theme
- nothing breaks on a phone or with the biggest text size

I checked every page with the axe accessibility checker in each theme, on phone and desktop sizes. Next I'm testing it with the NVDA screen reader.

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

Then open `localhost:5173` in your browser.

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
