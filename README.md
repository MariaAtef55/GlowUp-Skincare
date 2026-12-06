# Glow Up | Beauty & Skincare Demo Store ✨

A clean, responsive, and lightweight front-end e-commerce prototype for a beauty and skincare brand. Built entirely with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)**, designed to run smoothly offline without requiring any backend server or database setup.

---

## 🌟 Features

* **Responsive & Aesthetic UI:** Modern editorial layout crafted with CSS Grid, Flexbox, and custom CSS variables for consistent theming.
* **Dynamic Product Catalog:** Renders skincare, makeup, and body care products dynamically from structured JavaScript data.
* **Interactive Shopping Bag:**
  * Add/remove items and adjust quantities in real time.
  * Automatic calculation of subtotal, dynamic shipping rules (Free shipping on orders over **EGP 1,500**), and grand total.
  * Persistent cart state saved via `localStorage`.
* **Client-Side Authentication (Demo):**
  * User registration (Sign Up) and login (Sign In) flows with duplicate email validation.
  * Session persistence using `localStorage`.
* **Order Summary & Printable Receipt:**
  * Simulated checkout flow restricted to signed-in users.
  * Generates an itemized digital receipt with a built-in print option (`window.print()`).
* **Interactive Feedback:** Custom toast notifications, smooth modal overlays, and mobile-friendly navigation.

---

## 📁 Project Structure

```text
glow-up/
├── index.html      # Semantic HTML5 structure, sections, and modal templates
├── style.css       # Custom properties, layout styling, animations, and responsive media queries
├── script.js       # Product data, state management, localStorage persistence, and DOM logic
└── README.md       # Project documentation
```

---

## 🚀 How to Run (Offline)

No build tools, package managers, or local servers are required:

1. Download or clone the project folder to your computer.
2. Ensure `index.html`, `style.css`, and `script.js` are in the same directory.
3. Double-click **`index.html`** to open it directly in any modern web browser (Chrome, Edge, Firefox, Safari).

> **Note on Images & Fonts:** Product photography is loaded via Unsplash URLs and typography via Google Fonts. While all store functionality (cart, login, checkout) works 100% offline, an active internet connection is recommended on first load to display external images and fonts.

---

## 🛠️ Technical Highlights & Best Practices

* **Separation of Concerns:** Structure (`index.html`), presentation (`style.css`), and behavior (`script.js`) are cleanly separated.
* **Data Persistence:** Uses browser `localStorage` (`Glow Up Cart`, `Glow Up Users`, `Glow Up User`) to simulate database storage across page reloads.
* **Security Disclaimer:** Because this is a front-end demonstration prototype, user credentials are stored in plain text inside `localStorage`. In a production environment, authentication and data storage should be handled securely via an encrypted backend API.

---

## 📄 License

This project is created for educational and demonstration purposes. © 2026 Glow Up.
