# 🍰 The Pastry Place – Order Management System

A lightweight web-based order management system built using **HTML, CSS, and JavaScript**, integrated with **Google Sheets** for real-time data storage.

---

## 📌 Overview

The Pastry Place dashboard is designed to help manage customer orders efficiently.
It allows users to:

* Add customer details
* Select items dynamically
* Apply discounts
* Calculate totals
* Save orders directly to Google Sheets

---

## 🧩 Features

### 👤 Customer Management

* Capture customer name, phone number, and date of birth
* Auto-generate reminder date (5 days before DOB)

---

### 🛒 Dynamic Menu System

* Categorized menu:

  * No-Bake Cheesecakes
  * Baked Cheesecakes
  * Tiramisu
  * Brownies
* Add/remove quantity with real-time updates

---

### 💰 Pricing & Discounts

* Automatic total calculation
* Discount options:

  * 5%, 10%, 15%, 20%
* Dynamic price updates

---

### 📊 Order Storage (Google Sheets Integration)

* Orders are sent using **Google Apps Script**
* Data stored includes:

  * Customer details
  * Items ordered
  * Discount applied
  * Final total

---

### 📜 Order History Navigation

* Redirect to history page for viewing past orders

---

## 🏗️ Tech Stack

* **HTML5** – Structure
* **CSS3** – Styling
* **JavaScript (Vanilla)** – Logic & Interactivity
* **Google Apps Script** – Backend API
* **Google Sheets** – Database
* **Netlify** – Deployment

---

## 📂 Project Structure

```
project/
│
├── index.html 
├── dashboard.html
├── history.html
│
├── css/
│   └── dashboard.css
|   └── history.css
|   └── style.css
│
├── js/
│   ├── menu.js
│   └── dashboard.js
|   └──script.js
|   └──history.js
│
└── README.md
```

---

## ⚙️ How It Works

1. User enters customer details
2. Selects items from menu
3. System calculates total dynamically
4. On clicking **Save Order**:

   * Data is sent via `fetch()` to Google Apps Script
   * Script writes data into Google Sheet

---

## 🔐 Security Note

* The project uses a public Google Apps Script endpoint
* Basic validation is implemented
* For production use, additional security is recommended:

  * Secret key validation
  * Backend integration

---

## ⚠️ Known Limitations

* No backend server (frontend-only architecture)
* No authentication system
* Limited validation

---

## 🚀 Future Improvements

* Add Node.js backend with `.env` for secure API handling
* Implement authentication (admin panel)
* Improve UI/UX for premium experience
* Add analytics dashboard
* Enhance mobile responsiveness

---

## 💡 Author

Developed by **Ritika Sonkar**
Frontend Developer | Building modern web experiences

---

## ⭐ If you like this project

Give it a star ⭐ and share feedback!
