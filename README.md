# Honey & Crumb

A small-batch bakery pickup-booking prototype built with React, TypeScript, and Vite.

## Run locally

Requires Node.js 22.12 or newer and npm.

```sh
cd bakery-booking
npm ci
npm run dev
```

Vite prints the local development URL. To check the production build, run `npm run build`; to run the unit tests, use `npm test`; to lint, use `npm run lint`.

## Booking flow

Choose one of three bakery favorites, set a quantity, pick a day from tomorrow onward and an available pickup window, then enter a name and email. The page shows an order summary and a confirmation state.

This is a frontend-only demo: bookings are kept only in the current page session, are not saved after a refresh, and are not sent to a real bakery. It does not take payment.
