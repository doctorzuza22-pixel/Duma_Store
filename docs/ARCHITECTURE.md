# DUMA STORE architecture
- Customer: Expo React Native Android app; Firebase Authentication; API-backed catalogue, basket, orders and delivery tracking.
- Seller: responsive web portal; application approval is required before publishing listings.
- Admin: private web portal; role-protected seller, listing and order review with audit history.
- API: TypeScript service verifies Firebase ID tokens and enforces roles server-side.
- Data: managed PostgreSQL; ZAR amounts stored as integer cents.
- Stock: inventory distinguishes DUMA-owned warehouse stock from independent seller stock.
- Payments and couriers are provider adapters; no provider is treated as active until onboarding and credentials are complete.
