# Dishari Dashboard

![Dishari dashboard overview](screenshots/Dashboard-light-theme.png)

> **Dishari** (দিশারী) means "the one who shows the way." This dashboard guides an admin's decisions by bringing revenue, users, products and orders together in one place.

A responsive admin dashboard built with React, where an administrator can monitor business statistics, manage users and products, track orders and analyze sales performance.

## Features

### Dashboard overview
- [ ] Total revenue, users, orders and products
- [ ] Revenue chart
- [ ] Recent transactions
- [ ] Monthly performance indicators

### User management
- [ ] User list in a table
- [ ] Search users by name or email
- [ ] Filter by role and status
- [ ] Add, edit and delete users

### Product management
- [ ] Product listing
- [ ] Add, edit and delete products
- [ ] Stock availability indicators

### Order management
- [ ] Order list with ID, customer, amount and date
- [ ] Pending, completed and cancelled statuses
- [ ] Update order status

### Settings
- [ ] Admin profile
- [ ] Light/dark theme
- [ ] Basic preferences

## Tech stack

| Technology | Purpose |
|---|---|
| React | UI components |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS | Responsive styling |
| React Router | Page navigation |
| Recharts | Dashboard charts |
| Lucide React | Icons |
| localStorage | Persisting demo data in the browser |

## Getting started

### Prerequisites
- Node.js 22.22 or newer
- npm

### Installation
```bash
git clone https://github.com/YOUR-USERNAME/Dishari-dashboard.git
cd Dishari-dashboard
npm install
npm run dev
```
Then open http://localhost:5173 in your browser.

### Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code for problems |

## Project structure

```
src/
├── components/
│   ├── layout/      # Sidebar, Navbar, DashboardLayout
│   └── common/      # Reusable UI: StatCard, SearchBar, StatusBadge, ConfirmModal
├── pages/           # Dashboard, Users, Products, Orders, Settings
├── data/            # Mock data for users, products, orders and analytics
├── hooks/           # Custom hooks such as useLocalStorage
├── context/         # Shared app state (DashboardContext)
├── utils/           # Helpers such as formatCurrency
├── App.jsx
├── main.jsx
└── index.css
```

## Project Demo

### Dashboard
![Dashboard in light mode](screenshots/dashboard-light.png)

### Light and dark mode
<p>
  <img src="screenshots/Dashboard-light-theme.png" alt="Light mode" width="49%">
  <img src="D:\Projects\Dishari-dashboard\Dishari\screenshots\Dashboard-Mobile-Menu.png" alt="Dark mode" width="49%">
</p>

### User management
![Users page with search and filters](screenshots/Add-User-PopUp.png)

### Mobile
<img src="screenshots/Dashboard-mobile-menu.png" alt="Dashboard on a phone" width="300">

## Why localStorage?

This project stores its data in the browser's localStorage, so changes survive a page refresh without needing a server. That makes it easy to run and demo, but it has limits: the data lives in only one browser, anyone using that browser can change it, and there is no real login.

A production admin dashboard would use authenticated backend APIs and a database instead.

## What I'm learning

- Building reusable components and passing data with props
- Managing state with `useState` and syncing it to storage with `useEffect`
- Sharing state across pages with the Context API
- Client-side routing with React Router
- CRUD operations and array methods (`map`, `filter`, `find`)
- Responsive layouts with Tailwind CSS

## Roadmap

- [ ] Day 1: Layout, sidebar, navbar and dashboard overview with charts
- [ ] Day 2: User, product and order management, localStorage and theme toggle
- [ ] Deploy a live demo

## Author

**Your Name**
- GitHub: [your-username](https://github.com/KhushnurAnjum26))
- LinkedIn: [your-profile](https://linkedin.com/in/khushnur-anjum-tashme)
