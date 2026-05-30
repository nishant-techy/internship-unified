
---

## 📄 Documentation.md

```markdown
# Expense Tracker Documentation

This document provides a **detailed explanation** of the Expense Tracker web application, its structure, and functionality.

---

## 1. Project Overview

The Expense Tracker is a **web-based application** designed to help users:
- Log in securely.
- Track their income and expenses.
- Organize spending into categories.
- View totals (income, expenses, net balance).
- Persist their data online (via Firebase) and offline (via Local Storage).

---

## 2. Pages & Components

### 🔹 2.1 Homepage (`index.html`)
- Displays logo, tagline, and **Sign Up/Login** button.
- Popup modal for **authentication**:
  - Sign up
  - Login
  - Forgot password
- Integrated with **Firebase Authentication**.
- Redirects to `dashboard.html` after successful login/signup.

### 🔹 2.2 Dashboard (`dashboard.html`)
- **Sidebar Navigation**:
  - Home
  - Expenses
  - Income
  - Settings
  - Logout
- **Main Content**:
  - Quick actions: Add Expense, Add Income
  - Transactions table
  - Totals (Income, Expenses, Balance)
- **Settings**:
  - Add/delete categories
  - Choose currency
  - Upload profile avatar

---

## 3. Styling

- `style.css` → Homepage styles.
- `dashboard.css` → Dashboard styles.
- **Responsive design**:
  - Desktop: sidebar expanded
  - Tablet/mobile: sidebar collapses into hamburger menu
  - Modal dialogs are centered and accessible

---

## 4. JavaScript Logic

### 4.1 `script.js` (Homepage)
- Handles **popup open/close**.
- Email/password validation.
- Firebase **sign-up, login, logout, reset password**.
- Redirect if already logged in.

### 4.2 `dashboard.js` (Dashboard)
- **Authentication check**: redirects to homepage if not logged in.
- **Transactions**:
  - Add, edit, delete income/expenses.
  - Filter by type (Income/Expense).
  - Calculate totals.
- **Categories**:
  - Render categories.
  - Add/remove categories.
- **Currency**:
  - Save and format using Intl API.
- **Avatar Upload**:
  - Save to Local Storage + Firestore.
- **Responsive Sidebar**:
  - Hamburger/close button toggles on mobile.

---

## 5. Data Persistence

- **Local Storage**: 
  - Transactions
  - Categories
  - Avatar
  - Currency
- **Firestore**: 
  - Syncs same data under `users/{uid}` document.
- Sync happens on login and data updates.

---

## 6. Accessibility

- Modal dialogs use:
  - `aria-modal`, `aria-labelledby`
  - Keyboard navigation trap
- Sidebar uses `role="navigation"`
- Buttons use clear labels/icons

---

## 7. Security Considerations

- Firebase handles password hashing & auth.
- Passwords validated with **minimum length 6**.
- Email verification encouraged.
- Logout clears local storage.

---

## 8. Future Enhancements

- Export/import transactions.
- Charts & analytics (e.g., Pie chart by category).
- Mobile app version using React Native or Flutter.
- Multi-user sharing of expense tracking.

---
