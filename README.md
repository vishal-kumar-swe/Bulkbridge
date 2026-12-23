# BulkBridge
Hackathon prototype (INCEPTRIX 3.0) for hyperlocal wholesale procurement. All data is fictional.

## Run
Node.js 20 or newer. `npm install` needs internet once.

    npm install
    npm run dev      # open the printed URL
    npm test         # matching algorithm tests
    npm run build

## Architecture
- `src/data` mock suppliers
- `src/utils` matching algorithm and formatting
- `src/context` shared state, saved to localStorage
- `src/components`, `src/layouts`, `src/pages` UI and routes (`App.jsx`)

## Matching
Suppliers must sell the product, be within the radius and have stock of at least their MOQ.
Every subset is tried: each member gets its MOQ, then the rest goes to the cheapest first.
Plans are ranked on price premium, distance, rating and supplier count. If the order cannot
be filled, the plans with the most units are shown.

## Limitations
- Exponential search, capped at the 14 cheapest eligible suppliers.
- Ignores freight, taxes, discounts and delivery dates in ranking. Weights are hand-picked.
- Distances are fixed; the location text is not geocoded.
- One product per supplier. Accepting a quote does not reserve or reduce stock.
- No authentication, payments, delivery booking or live data. Data stays in one browser.
