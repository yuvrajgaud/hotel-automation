# 🍽️ Hotel Automation — QR Ordering & Kitchen Management System

A modern, responsive QR-based restaurant and hotel ordering web application built with **React**, **Vite**, and **Tailwind CSS**. Designed to streamline table-side ordering, prevent fake remote orders via geofencing, and synchronize orders in real time between customers, kitchen staff, and business owners.

---

## ✨ Key Features

### 1. 📱 Customer Digital Menu (Mobile-First)
* **Table QR Ordering:** Browse categories, view item details, and place orders directly from a table QR scan.
* **Customizations & Add-ons:** Toggle dish preferences (e.g., *Less Onion*, *Extra Butter*, *Less Spicy*) and adjust item quantities dynamically.
* **Multi-Channel Support:** Seamlessly switch between **Dine-In**, **Takeaway**, and **Home Delivery** modes.
* **Geofencing Security Check:** Built-in location verification simulator to block fake orders placed outside the restaurant premises.

### 2. 🖥️ Owner Dashboard & Kitchen Display Screen (KDS)
* **Live Business KPIs:** Real-time overview of total orders, daily revenue (`₹`), and active table occupancy.
* **Interactive Order Management:** Cycle incoming orders through `NEW`, `COOKING`, and `READY` states with instant status updates.
* **High-Contrast KDS Tickets:** Dedicated kitchen view highlighting dish customizations and live preparation timers to reduce wrong orders.
* **CRM & WhatsApp Marketing Preview:** Customer order logs synced for targeted WhatsApp promotional campaigns (ready for **n8n** & **Google Sheets** webhook integration).

### 3. ⏱️ Live Customer Order Tracker
* **Unique Order IDs:** Every placed order generates a trackable ID (e.g., `#SS-2047`).
* **Real-Time Progress Stepper:** Visual timeline tracking *Order Received*, *Kitchen Preparing*, *Ready at Counter*, and *Served at Table*.

---

## 🛠️ Tech Stack

* **Frontend:** React 18, Vite
* **Styling:** Tailwind CSS, PostCSS
* **Icons:** Lucide React
* **Automation Ready:** Structured for webhook integration with **n8n**, **Google Sheets**, and **WhatsApp Cloud API**

---

## 🚀 Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd hotel-automation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```text
hotel-automation/
├── src/
│   ├── components/     # Modular UI views (Menu, Owner Dashboard, KDS, Tracker)
│   ├── App.jsx         # Main application state & view switcher
│   ├── main.jsx        # React DOM entry point
│   └── index.css       # Tailwind CSS imports & custom utility styles
├── index.html          # App entry HTML
├── package.json        # Project dependencies & scripts
├── tailwind.config.js  # Tailwind theme configuration
└── vite.config.js      # Vite bundler configuration
```

---

## 🗺️ Roadmap

- [x] **v1.0:** Complete interactive frontend UI prototype (Customer Menu, KDS, Owner Dashboard, Live Tracker)
- [ ] **v1.1:** Connect order placement & status updates to **n8n webhooks**
- [ ] **v1.2:** Automated **Google Sheets** order logging & **WhatsApp** receipt/promo triggers
- [ ] **v2.0:** Multi-restaurant white-label branding & admin authentication
