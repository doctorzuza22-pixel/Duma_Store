# DUMA STORE 🇿🇦

**Your Market. Your Choice.** South African multi-vendor marketplace by DUMA.

## Three connected experiences
- Customer Android app: discover products, accounts, basket, orders and delivery tracking.
- Seller web portal: apply to sell, manage products, stock, orders and fulfilment.
- Private admin portal: approve sellers, moderate listings and oversee operations.

## Launch decisions
South Africa first (ZAR); Android customer app first; web seller/admin portals; Firebase Authentication and notifications; managed PostgreSQL; seller approval before selling; DUMA warehouse and independent seller inventory; partner couriers first.

## Stage 1 status
This repository is the initial application foundation. Payment processing, courier integrations, production credentials, compliance review and store publication are not yet enabled. Do not process real customer funds until provider onboarding, security review and end-to-end testing are complete.

## Brand
Use the original DUMA logo artwork; do not redraw or replace it. Preserve the Africa artwork and green/gold/black/white palette. Contain the image without cropping or stretching in headers and splash screens. Source asset: https://raw.githubusercontent.com/doctorzuza22-pixel/DUMA-Browser/main/app/src/main/assets/duma_logo.jpg

## Roadmap
1. Bundle the original logo and generate adaptive Android launcher icons.
2. Configure Firebase and register Android package `com.duma.store`.
3. Provision PostgreSQL and run the initial migration.
4. Build seller approval, catalogue, basket and order workflows.
5. Add licensed payment and courier providers after onboarding.
