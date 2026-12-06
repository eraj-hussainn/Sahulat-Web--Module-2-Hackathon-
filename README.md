<!-- # Sahulat – One App for Everyday Services
Open index.html in any browser, or use VS Code Live Server. No JSON file and no server are needed:
provider data lives in js/providers-data.js (sample data, replace with your official list if required).

Pages: index, services, providers, profile, booking, bookings, contact (.html)
JS: app.js (shared: layout, language, theme, contact details, service options), providers-data.js, home.js, services.js,
    providers.js, profile.js, booking.js, bookings.js, contact.js
Change contact details / map location in one place: SITE object at the top of js/app.js -->



# Sahulat – One App for Everyday Services

**Sahulat** is a bilingual (English & Urdu), server-free web application built for **Saylani IT FemHack 2026** that connects households in Karachi with verified local service providers across **Home Services**, **Health**, **Bills & Top-ups**, and **Education**.

🌐 **Live Demo:** [https://github.io](https://github.io)


## ✨ Key Features

* **Bilingual Interface (English & Urdu / RTL):** One-tap language switcher (`EN` / `اردو`) that automatically updates text, layout direction (`LTR` / `RTL`), and Nastaliq typography.
* **Light & Dark Theme:** Persistent theme toggle saved in `localStorage` with high-contrast colors across cards, forms, and embedded maps.
* **Service Discovery & Smart Filtering:** Browse 22 sub-services across 4 categories or filter providers by keyword, category, Karachi neighborhood, verification badge, saved status, rating, price, and experience.
* **Instant Booking Flow (No Account Required):** Validated booking form with automatic area checks, time-slot selection, quick-note chips, sample autofill, and live booking summary.
* **Booking Management (`My Bookings`):** Track, search, filter by status (`Pending`, `Confirmed`, `Completed`, `Cancelled`), cancel pending requests, and clear cancelled bookings via `localStorage`.
* **Zero Backend / Server-Free Setup:** Runs directly in any browser or VS Code Live Server with structured provider data stored in `js/providers-data.js`.



## 📁 Project Structure

```text
Sahulat/
├── assets/
│   ├── hero.svg              # Landing page illustration
│   └── logo.svg              # Sahulat brand mark & favicon
├── js/
│   ├── app.js                # Shared layout, translations (EN/UR), theme, SITE config & helpers
│   ├── providers-data.js     # Local provider dataset across all categories
│   ├── home.js               # Landing page categories, search suggestions, live stats & top providers
│   ├── services.js           # Service directory tabs, category cards & provider counts
│   ├── providers.js          # Multi-criteria provider filtering, sorting & URL state sync
│   ├── profile.js            # Individual provider profile, services list & related providers
│   ├── booking.js            # Booking form validation, quick notes & localStorage persistence
│   ├── bookings.js           # Booking tracker, status filters & cancellation modal
│   └── contact.js            # Contact cards, message form & Karachi map location
├── index.html                # Home / Landing page
├── services.html             # All service categories & sub-options
├── providers.html            # Find & filter service providers
├── profile.html              # Provider details & direct booking sidebar
├── booking.html              # Service booking request form
├── bookings.html             # My Bookings dashboard
├── contact.html              # Contact & Karachi support center
├── style.css                 # Responsive design system (LTR/RTL & Light/Dark themes)
└── README.md                 # Project documentation



## 🚀 How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com
   ```
2. Open **`index.html`** directly in any web browser, or open the folder in **VS Code** and launch with **Live Server**.
3. To update contact details, phone numbers, or the map pin across the entire site, edit the **`SITE`** object at the top of `js/app.js`.



## 🛠️ Built With

* **HTML5** (Semantic, accessible markup with ARIA live regions & keyboard navigation)
* **CSS3** (Custom properties, CSS Grid/Flexbox, logical RTL properties, Light/Dark themes)
* **Vanilla JavaScript (ES5/ES6)** (`localStorage` persistence, URL query state, dynamic bilingual rendering)
* **Font Awesome 6 & Google Fonts** (`Inter` & `Noto Nastaliq Urdu`)

