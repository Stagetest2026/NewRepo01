# Honey & Crumb — Bakery pickup

A small-batch bakery pickup-booking prototype built with React, TypeScript, and Vite.

## Requirements

- Node.js 22.12 or newer
- npm

## Commands

```sh
npm ci           # install dependencies from the lockfile
npm run dev      # start the local development server
npm run build    # type-check and create a production build
npm test         # run unit tests once
npm run lint     # lint the project
```

## What it does

Customers can reserve a bakery favorite, choose a quantity, select a pickup day from tomorrow onward and an available pickup window, then provide a name and email. The page shows a live order summary and a confirmation state.

This is a frontend-only demo: bookings exist only in the current page session, are not retained after a refresh, and are not sent to a bakery. No payment is taken.
