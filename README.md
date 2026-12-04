# Dishari Dashboard

![Dishari dashboard overview](screenshots/dashboard-light.png)

> **Dishari** (দিশারী) means "the one who shows the way." This dashboard guides an admin's decisions by bringing revenue, users, products and orders together in one place.

A responsive admin dashboard built with React, where an administrator can monitor business statistics, manage users and products, track orders and analyze sales performance.

> ⚠️ **Frontend demo:** This project uses mock data and the browser's localStorage. It is not a production admin system: there is no backend, database or authentication. See [Why localStorage?](#why-localstorage) below.

## Features

### Dashboard overview
- Revenue and order totals for the last 12 months, with the change from last month
- User and product counts that update as you edit data
- Revenue line chart and monthly orders bar chart, with hover tooltips
- Table of the 5 most recent transactions
- Progress bars for monthly targets and store health

### User management
- User table with initials avatars, roles, status badges and join dates
- Search by name or email
- Filter by role and status
- Add, edit and delete users, with a confirmation before deleting

### Product management
- Product table with prices in Taka (৳)
- Stock indicators: in stock, low stock and out of stock
- Search, plus category and stock-level filters
- Add, edit and delete products, with form validation

### Order management
- Status tabs (All, Pending, Completed, Cancelled) with live counts
- Search by order ID or customer
- Change an order's status straight from the table

### Settings
- Admin profile shown in the top bar
- Light and dark theme
- Adjustable low-stock warning level
- Reset demo data to the original values

### Across the app
- Responsive layout: fixed sidebar on desktop, slide-in menu on mobile
- All changes are saved in the browser and survive a page refresh
- Page navigation without reloading, plus a 404 page for unknown URLs

## Project Demo

### Light and dark mode
<p>
  <img src="screenshots/dashboard-light.png" alt="Dashboard in light mode" width="49%">
  <img src="screenshots/dashboard-dark.png" alt="Dashboard in dark mode" width="49%">
</p>

### User management
![Add user pop-up](screenshots/add-user.png)

### Mobile
<img src="screenshots/mobile-menu.png" alt="Mobile menu" width="300">

## Tech stack

| Technology | Purpose |
|---|---|
| React 19 | UI components |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS v4 | Responsive styling and dark mode |
| React Router v8 | Page navigation |
| Recharts | Dashboard charts |
| Lucide React | Icons |
| Context API | Sharing app data between pages |
| localStorage | Saving demo data in the browser |

## How it works

- `DashboardProvider` holds all the app's data (users, products, orders and settings) and shares it through the Context API.
- A custom `useLocalStorage` hook saves every change to the browser, so data is still there after a refresh.
- Each page reads data and actions with the `useDashboard()` hook, so pages never change data directly.

## Getting started

### Prerequisites
- Node.js 22.22 or newer
- npm

### Installation
```bash
git clone https://github.com/KhushnurAnjum26/Dishari.git
cd Dishari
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
│   ├── common/      # Reusable UI: StatCard, StatusBadge, SearchBar, Modal, ConfirmModal, PageHeader
│   ├── dashboard/   # Charts and panels for the Dashboard page
│   ├── layout/      # DashboardLayout, Sidebar, Navbar and the list of pages
│   ├── products/    # Add/edit product form
│   └── users/       # Add/edit user form
├── context/         # DashboardContext and DashboardProvider (shared app data)
├── data/            # Demo data: users, products, orders and sales history
├── hooks/           # useLocalStorage and useDashboard
├── pages/           # Dashboard, Users, Products, Orders, Settings, NotFound
├── utils/           # Formatting (Taka, numbers, dates) and stock helpers
├── App.jsx          # Routes
├── main.jsx         # Entry point
└── index.css        # Tailwind setup, dark mode and reusable classes
```

## Why localStorage?

This project stores its data in the browser's localStorage, so changes survive a page refresh without needing a server. That makes it easy to run and demo, but it has limits: the data lives in only one browser, anyone using that browser can change it, and there is no real login.

A production admin dashboard would use authenticated backend APIs and a database instead. Because every data change goes through `DashboardProvider`, that is the one file that would need to call an API.

## What I learned

- Building reusable components and passing data with props
- Managing state with `useState` and syncing it to storage with `useEffect`
- Writing custom hooks and sharing state with the Context API
- Client-side routing with nested routes and a shared layout
- Controlled forms with validation
- CRUD operations with array methods (`map`, `filter`, `find`, `reduce`)
- Charts with Recharts
- Responsive layouts and dark mode with Tailwind CSS

## Roadmap

- [x] Layout, sidebar, navbar and dashboard overview with charts
- [x] User, product and order management
- [x] localStorage persistence, settings and dark mode
- [ ] Deploy a live demo
- [ ] Connect to a real backend API with login

## Author

**Khushnur Anjum**
- GitHub: [KhushnurAnjum26](https://github.com/KhushnurAnjum26)
- LinkedIn: [khushnur-anjum-tashme](https://linkedin.com/in/khushnur-anjum-tashme)
