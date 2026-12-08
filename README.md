# Cuddle Corner

**Soft friends for birthdays, gifts and everyday cuddles.**

Cuddle Corner is a responsive e-commerce application for plush toys, designed around a warm and playful birthday theme. Visitors can explore the collection and follow a simulated shopping journey from the homepage to order confirmation.

![Cuddle Corner homepage and birthday collection](docs/screenshots/Home-hero.png)

## About the project

Cuddle Corner was developed as an individual school project during my studies at Newton. I designed the interface in Figma and built the application with React, focusing on a clear shopping flow, reusable components and a responsive user experience. A local JSON Server provides product and order data for the demonstration.

## Screenshots

### Shop by category

The homepage combines a category carousel with featured plushies, helping visitors explore the collection.

![Category carousel and featured products](docs/screenshots/Category.png)

### Product browsing

Visitors can search for products, filter by category, open product details and add items to the cart.

![Product list filtered by Wild Friends](docs/screenshots/Products.png)

### Shopping cart

The cart lets visitors adjust quantities, remove items and review discounts, delivery and the order total before checkout.

![Shopping cart and order summary](docs/screenshots/Cart.png)

## Features

- Responsive layout for desktop and mobile.
- Homepage with a birthday collection carousel, categories and featured products.
- Product search, category filtering and individual product detail pages.
- Shopping cart with quantity controls, discounts and order totals.
- Simulated checkout with customer details, payment selection and order confirmation.
- Cart, checkout draft and latest order saved in browser localStorage.
- Feedback notification when an item is added to the cart.

## Tech stack

- **Frontend:** React, React Router, JavaScript, CSS and Vite.
- **State and storage:** React Context and browser localStorage.
- **Mock backend:** JSON Server and a local `db.json` file.
- **Design:** Figma.

## Design

The interface uses soft colors, rounded shapes and plush toy illustrations to create a friendly shopping experience. The design was planned in [Figma](https://www.figma.com/design/7KND47di6pnKt4qzwZsGrM/Cuddly-Corner---E-commerce-UI?node-id=0-1).

## Getting started

### Prerequisites

Install Node.js and npm. Check that they are available in your terminal:

```bash
node --version
npm --version
```

Clone the repository from GitHub and open its root directory. Start the backend and frontend in **two separate terminals**.

### Start the mock backend

From the project root:

```bash
cd server
npm install
npm run dev
```

Leave this terminal running. JSON Server uses port `3001` and stores products and orders in `server/db.json`.

- Products: http://localhost:3001/products
- Orders: http://localhost:3001/orders

### Start the frontend

Open another terminal at the project root:

```bash
cd client
npm install
npm run dev
```

Open the address printed by Vite, normally http://localhost:5173. Both servers must be running to browse products and place a simulated order. The frontend expects the API on port `3001`. No `.env` file is required.

### Try the shopping flow

Browse or search for a product, add it to the cart and proceed to checkout. Enter test details and choose Card or Swish to submit a simulated order. The order is saved in `server/db.json`; no real payment is processed.

There is no login system or test account. The My Account, Favorites and About Us pages are placeholders for future development.

## Project structure

```text
cuddle-corner/
  client/                  React and Vite frontend
    public/                Product images, logos and other static assets
    src/
      assets/              Imported icons and assets
      components/          Reusable interface components
      context/             Shared cart state
      pages/               Application pages
      utils/               Pricing and localStorage helpers
      App.jsx              Routes and shared layout
      main.jsx             Application entry point
  server/
    db.json                Products and simulated orders
    package.json           JSON Server dependency and start script
  docs/                    Design documentation and screenshots
  README.md
```

## How it works

The frontend requests products from `GET /products` and individual products from `GET /products/:id`. Category filtering and search are performed in the frontend after products have been loaded. Checkout sends an order to `POST /orders`.

`CartContext` shares cart contents and totals across the application. Pricing helpers keep the birthday discount consistent throughout the shopping flow. Browser localStorage keeps the cart and checkout draft available after a refresh.

## Future improvements

- Add working accounts and saved favorites.
- Replace the mock backend with a production backend and database.
- Add automated tests and improve accessibility.
- Add real payment integration and server-side validation for a production version.

## Troubleshooting

If products do not appear, check that JSON Server is running at http://localhost:3001/products and that the frontend is running in a separate terminal. If you see `EADDRINUSE`, port `3001` is already in use; stop the process using it or use the existing server if it is this project's JSON Server.
