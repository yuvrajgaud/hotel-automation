# Sharma Sweets & Restaurant

Responsive React + Vite frontend prototype for a QR-based restaurant ordering and management system.

## Run locally

1. Install Node.js (LTS).
2. Extract/open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the localhost address printed in the terminal.

## Included views

- Customer QR menu with categories, search, customization, cart, location-check simulator and order placement.
- Owner dashboard with live orders, status controls, kitchen display tickets, preparation timers and CRM promo simulator.
- Live order tracker with a demo progress stepper.

## Latest visual update

The customer menu now opens with an editorial, food-led hero carousel inspired by the supplied reference video: warm cream background, bold burgundy typography, pill navigation, oversized food photography, slide indicators, previous/next controls and a subtle floating/entrance animation. The featured dishes (Modak, Idli, Vadapav and Samosa) can be added directly to an order from the hero.

## Notes

This is a frontend-only demo. Orders are shared between views using React state. Real GPS geofencing, persistent storage, Google Sheets sync and WhatsApp messaging require backend/API integration. Food photography is loaded from Unsplash URLs and therefore requires an internet connection.
