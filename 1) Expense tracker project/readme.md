# Expense Tracker Web Application

A responsive web application that allows users to **track income, expenses, and categories** with authentication and persistent storage using **Firebase Authentication + Firestore + Local Storage**.

---

## 🚀 Features

- **User Authentication**
  - Sign up, login, and logout using Firebase.
  - Password reset via email.
  - Email verification on sign-up.
  - Persistent login session.

- **Dashboard**
  - Add **income** and **expense** transactions.
  - Categorize transactions (custom categories supported).
  - View totals: **income, expenses, net balance**.
  - Responsive transaction table with scrolling.

- **Settings**
  - Add/delete categories.
  - Change preferred currency.
  - Upload and save custom avatar.

- **Data Storage**
  - Local storage for offline support.
  - Firebase Firestore sync for persistence across devices.

- **Responsive Design**
  - Works on desktop, tablet, and mobile.
  - Hamburger + collapsible sidebar for smaller screens.

---

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)
- **Authentication & Database**: Firebase Authentication, Firebase Firestore
- **UI/UX**:
  - Responsive design with media queries
  - Accessible modal dialogs
  - Sidebar navigation with ARIA labels

---

## 📂 Project Structure

├── index.html # Landing page (login & signup form)
├── dashboard.html # Dashboard (after login)
├── style.css # Styles for homepage
├── dashboard.css # Styles for dashboard
├── script.js # Authentication and homepage logic
├── dashboard.js # Dashboard logic (transactions, categories, settings)
├── images/ # Logos and background assets
└── README.md # Project overview