# Intraday Quant — Android PWA starter

A mobile-first paper-trading demonstration app. It does **not** connect to Zerodha, fetch live prices, or place real orders.

## View the hosted app

After GitHub Pages finishes its first deployment, open:

<https://srirajkumar3.github.io/intraday-quant/>

On Android, open the URL in Chrome and choose **Add to Home screen** or **Install app** from the browser menu. HTTPS is required for service-worker installation and offline caching.

## Features

- NIFTY 50 / BANK NIFTY demonstration market selector
- Locally generated demo scanner display
- Simulated long/short paper positions and price movement controls
- Realised/unrealised P&amp;L and locally stored trade history
- CSV export and sample backtest information panel
- PWA manifest and service worker

## Limitations

Displayed market values and indicator values are placeholders. The scanner alternates illustrative signals and is not a validated strategy. No historical data or real backtest engine is included. No broker API credentials are requested or stored. This is a starter PWA, not a compiled APK.

Educational simulator only. No live prices or brokerage orders. Trading involves risk; demo P&amp;L excludes charges, taxes, and slippage.
