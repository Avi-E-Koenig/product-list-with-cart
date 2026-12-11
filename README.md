# Frontend Mentor - Product list with cart solution

This is a solution to the [Product list with cart challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Component breakdown](#component-breakdown)
  - [State: props first, then Context](#state-props-first-then-context)
  - [How the CSS is organised](#how-the-css-is-organised)
  - [Keyboard and screen reader behaviour](#keyboard-and-screen-reader-behaviour)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A dessert menu with a cart: add items, change quantities, remove lines, confirm the order in a modal and start again. Built in React as the second project of Frontend Mentor's JavaScript frameworks and libraries path. The product grid renders from `data.json`, and every count and total is computed from the cart.

### The challenge

Users should be able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Do all of the above with the keyboard alone, with focus kept in a sensible place when buttons swap or disappear (see [Keyboard and screen reader behaviour](#keyboard-and-screen-reader-behaviour))

### Screenshot

![The page at 1440px: a three-column grid of nine desserts on the left, three of them outlined in red with quantity steppers; on the right a white cart card titled "Your Cart (7)" listing Classic Tiramisu 1x, Vanilla Bean Crème Brûlée 4x and Vanilla Panna Cotta 2x, an order total of $46.50, a carbon-neutral note and a red Confirm Order button](./screenshots/desktop.jpg)

<img src="./screenshots/mobile.jpg" alt="The order confirmation on a 375px phone: a white sheet slides up from the bottom with a green check, 'Order Confirmed', the three ordered items with thumbnails and line totals, an order total of $46.50 and a Start New Order button" width="375">

### Links

- Solution URL: [Product list with cart on Frontend Mentor](https://www.frontendmentor.io/solutions/product-list-with-cart-in-react-ts-props-then-context-usereducer-zIWayyP0LY)
- Repository URL: [github.com/Avi-E-Koenig/product-list-with-cart](https://github.com/Avi-E-Koenig/product-list-with-cart)
- Live Site URL: [avi-e-koenig.github.io/product-list-with-cart](https://avi-e-koenig.github.io/product-list-with-cart/)

## My process

Colours, type presets, spacing and radii come from the Figma file's variables. The build was pixel-compared with the Figma frames at 375px, 768px and 1440px, in the empty, filled-cart and confirmation states.

### Built with

- React 19 and TypeScript (strict), scaffolded with Vite's `react-ts` template
- React Context + `useReducer` for the cart (no state library)
- Plain CSS: one stylesheet imported per component, BEM class names, design tokens as custom properties
- Native `<dialog>` for the order confirmation
- Vitest and Testing Library (15 tests: cart logic, price formatting, the context and the keyboard flows through the whole app)
- oxlint, Stylelint (standard config) and Prettier
- Red Hat Text, self-hosted as one variable font
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

```bash
npm ci
npm run dev      # Vite dev server
npm test         # Vitest
npm run build    # tsc -b, then vite build into dist/
```

### Component breakdown

```text
CartProvider                 cart state (Context + useReducer)
└─ App                       <main>; owns "is the dialog open"
   ├─ ProductList            "Desserts" + the grid from data.json
   │  └─ ProductCard ×9      picture, Add to Cart ⇄ quantity stepper, name, price
   ├─ Cart                   "Your Cart (n)", total, Confirm Order
   │  ├─ CartLine ×n         quantity, unit price, line total, remove
   │  └─ EmptyCart           illustration + hint
   └─ OrderConfirmation      <dialog>: summary + Start New Order
      └─ ConfirmedLine ×n    thumbnail, quantity, line total
```

- **The cart is an array of `{ product, quantity }`** in the order items were added. Item count, line totals and the order total are derived with small functions in [`src/cart.ts`](./src/cart.ts), never stored, so they can't drift out of sync.
- **Every cart update is a pure function** (`addItem`, `increment`, `decrement`, `removeItem`). Decrementing below 1 removes the line, which is what turns the stepper back into "Add to Cart".
- **Products are keyed by name.** `data.json` has no ids, and the names are unique and never change.
- The Add to Cart button and the stepper stayed inside `ProductCard`: they swap places and share focus handling, so splitting them out would only move props around.

### State: props first, then Context

The path article suggests building the cart with plain component state and props first, then adding global state. The git history has both steps:

1. **Props** ([`feat(products)` … `feat(order)`](https://github.com/Avi-E-Koenig/product-list-with-cart/commits/main)): `App` held `useState<CartLine[]>` and passed `cart` plus four handlers down through `ProductList` to every `ProductCard`, and to `Cart`. `ProductList` didn't use the cart at all; it only forwarded it.
2. **Context** (`refactor(reducer)`, then `refactor(state)`): `CartProvider` in [`src/context/CartContext.tsx`](./src/context/CartContext.tsx) owns the cart with `useReducer(cartReducer)`, where the reducer just routes each action to the same pure functions. Components call `useCart()` for what they need. `App` now only holds UI state (whether the dialog is open), and `ProductList` takes just the products.

The integration tests were written before the refactor and passed unchanged after it, apart from wrapping `<App />` in the provider.

### How the CSS is organised

- [`src/styles/global.css`](./src/styles/global.css): the `@font-face`, every design token, a small reset, one focus ring for all controls, the shared red pill button, `.visually-hidden`, and reduced motion.
- Each component imports its own stylesheet (`ProductCard/ProductCard.css`, …), named with BEM after the component (`.product-card__image`, `.cart-line__remove`).
- Mobile first. At 40em (640px) the grid goes to three columns with the cart below it (Figma's tablet frame); at 64em (1024px) the cart moves beside the list (800px + 384px at 1440px).
- **Art-directed images:** each card is a `<picture>` with the mobile, tablet and desktop crops from `data.json`; the thumbnail is only used in the confirmation.
- Grid tracks are `minmax(0, 1fr)`, so 200% text at 320px can't push the page sideways.

### Keyboard and screen reader behaviour

- **Focus follows the swap.** Pressing Add to Cart unmounts that button, so focus moves to the stepper's + button. When − takes the quantity to 0, focus goes back to the card's Add to Cart.
- **Removing a cart line** moves focus to the next line's remove button (or the previous one), and to the "Your Cart" heading when the cart is empty.
- **Every button names its product**: "Add to Cart: Waffle with Berries", "Increase quantity of …", "Remove … from cart". The stepper is a labelled group.
- **A polite status region** announces each change ("Waffle with Berries, quantity 2. Cart: 3 items.").
- **The confirmation is a native `<dialog>`** opened with `showModal()`: the browser traps focus, makes the page inert and closes on Esc (focus returns to Confirm Order). Focus starts on the "Order Confirmed" heading so the summary is read from the top. Start New Order empties the cart and moves focus to the "Desserts" heading, because the Confirm button it would return to no longer exists.
- The 20px stepper and remove buttons keep their size but get a 44px hit area through a transparent `::after`.

### Decisions the design left open

- **Prices come from `data.json`.** Some Figma frames disagree with it (the brownie is $5.50 in the main frames, $3.00 behind the modal; the data says $4.50). The data wins, and totals are computed.
- **Product photos have empty `alt`.** The name is the heading right below each photo, so a description would repeat it for screen reader users; the photos add no information beyond it.
- **Esc closes the confirmation without clearing the cart**, so someone who opened it by mistake keeps their order. Only Start New Order resets.
- **Product names are `<h2>`s** under the "Desserts" `<h1>`, so the heading outline doesn't skip a level; the cart and dialog titles are `<h2>`s too.
- **No colour changes:** every text pair in the design passes WCAG AA (the lowest is the red price on the page background, 4.90:1), and the remove button's ring is 3.11:1 against white, above the 3:1 needed for controls.

### What tripped me up

**The button the user pressed disappears.** React renders Add to Cart or the stepper, never both, so without help focus would fall back to `<body>` after every click. Each card remembers where focus should go (`'stepper'` or `'add'`) in a ref before updating the cart, and an effect applies it once the swap has rendered. The cart's remove buttons needed the same idea, with a `Map` of button refs keyed by product name.

**jsdom has `<dialog>` but no `showModal()`.** The test setup adds a minimal stand-in that toggles `open` and fires `close`, which is enough to test the dialog's contents and the focus hand-off.

**Every card jumped as its photo loaded.** Lighthouse measured a layout shift of 0.73 on mobile even though each `<source>` and `<img>` has `width` and `height`. The `<picture>` was a flex item in a column with `align-items: center`, so it shrank to its content, which is 0px wide until the photo arrives. Stretching it (`align-self: stretch`) gives the image a width, and the size attributes then reserve the height: layout shift 0. A preload for the font removed the last small shift on the heading.

**"Desserts" at 200% text is wider than a 320px screen.** At 80px a single word can't wrap, so the page scrolled sideways in the Firefox 32px-font sweep. Headings now allow `overflow-wrap: anywhere`, which only kicks in when the word doesn't fit.

### What I learned

**Prop drilling is easy to spot once you look for pass-through props.** In step 1, `ProductList` accepted the cart and three handlers only to hand them to `ProductCard`. That forwarding layer is what Context removed; the cart logic itself didn't change.

**A reducer is a good home for "what changed" too.** The status message is computed in the same reducer step from the new cart and the action, so the announcement can never describe a different state from what's on screen:

```ts
function reducer(state: CartState, action: CartAction): CartState {
  const cart = cartReducer(state.cart, action);
  return { cart, announcement: describeChange(cart, action) };
}
```

**Native `<dialog>` does most of a modal's accessibility for free**: focus trap, Esc, inert background and focus return. What's left is choosing where focus starts and where it goes when the opener is gone.

### Checks

- Pixel comparison with the Figma frames (filled cart): 3.0% of pixels differ at 1440px, 4.4% at 768px, 6.9% at 375px; empty state 2.3%; confirmation 1.8% (1440px) and 5.0% (375px). Most of the difference is text anti-aliasing and the data-driven prices.
- axe-core (WCAG 2.2 A/AA): no violations at 375px and 1440px, with the cart empty, filled, and with the confirmation open.
- A sweep in Chromium, Firefox and WebKit from 320px to 1920px, landscape phones, 200% and 400% zoom, and 200% text: no overflow.
- Lighthouse on the live site: mobile 99 performance, 100 accessibility, best practices and SEO (LCP 1.9s, layout shift 0); desktop 100 in all four.
- Keyboard only, in all three engines: add, increase, decrease to 0, remove, confirm, Esc, reopen, Start New Order, with a visible focus ring at every step.

### Continued development

- Persist the cart in `localStorage` so a reload keeps the order (merging with the current product list on read, in case a product disappears).
- Try the same Context with a selector-style split (one context for the cart, one for the actions) and measure whether it saves any re-renders on a nine-item page, or whether it's complexity for nothing.
- The next path project is a form (a mortgage calculator): I want to see how controlled inputs and validation fit the same "pure functions + thin components" structure.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the two-step state approach (props, then Context) and the component split. Claude imported the Figma file, read the values from it, and drafted the components, styles, tests and this README.
- Scripted checks compared each state with the Figma frames, ran axe-core, swept screen sizes, zoom and text size in three browser engines, and ran the keyboard flow in Chromium, Firefox and WebKit.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
