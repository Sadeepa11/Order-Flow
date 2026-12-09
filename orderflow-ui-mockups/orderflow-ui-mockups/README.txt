ORDERFLOW — UI MOCKUPS
Order & delivery management system · HTML prototype
===================================================

HOW TO USE
Open index.html in any browser. No server, no build step, no internet
connection needed. The sidebar links navigate between the console screens.

FILES
  index.html          Dashboard — KPIs, charts, recent orders, alerts
  leads.html          Lead Inbox — Meta / Google / TikTok / WhatsApp enquiries
  orders.html         Orders list — filters, bulk actions, carrier + tracking
  order-detail.html   Single order — items, delivery, tracking link, timeline
  order-new.html      Create order — manual entry form
  customers.html      Customer records with lifetime value and risk
  products.html       Products and stock levels
  deliveries.html     Dispatch board — unassigned / rider / courier / done
  riders.html         Own delivery riders, live route, zone coverage
  couriers.html       Courier partners and status-code mapping
  messaging.html      Automatic SMS rules and template editor
  reports.html        Channel and courier performance
  settings.html       Business profile, team, order rules, webhooks
  login.html          Staff sign-in (not in the sidebar — open directly)
  tracking.html       Public customer tracking page (open directly)
  rider-app.html      Rider mobile app, two screens (open directly)

  assets/app.css      The single stylesheet every page shares

NOTES FOR DEVELOPERS
  * All colour, spacing, radius and type values are CSS custom properties
    at the top of assets/app.css — change the theme in one place.
  * Status colours are used consistently across every screen:
    New=amber  Confirmed=blue  Packed=violet  Dispatched/Out=teal
    Delivered=green  Returned/Failed=red  Cancelled=grey
  * Every badge carries a dot and a word, so the UI still reads correctly
    in greyscale and for colour-blind users.
  * These are static mockups: buttons, filters and switches do not react.
    They exist to lock the layout and visual language before the React
    build starts.
  * Screens were designed at 1600px wide. Responsive breakpoints are not
    included except on the tracking page and the rider app, which are
    mobile-first.

See the accompanying PDF, "OrderFlow — Project Structure Document", for the
Next.js folder structure, database schema, API routes and integration
specifications that go with these screens.
