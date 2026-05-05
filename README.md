# Invoicify 🧾

A complete **Business Management Platform** built for Indian businesses — featuring invoicing, inventory, customer management, and real-time dashboards.

---

## Features

- 📊 **Dashboard** — Revenue trends, top customers, and KPI overview
- 🧾 **Invoices** — Create, manage, and export GST-ready PDF invoices
- 👥 **Customers** — Full customer profiles with credit limits and payment terms
- 📦 **Inventory** — Product catalog with stock tracking and reorder alerts
- 📝 **Activity Log** — Full audit trail of all business actions

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router, Tailwind CSS |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| PDF Export | jsPDF, jsPDF-AutoTable |
| Charts | Plotly.js |

---

## Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL running locally

### 1. Install frontend dependencies
```bash
npm install
```

### 2. Install backend dependencies
```bash
cd invoicify-backend
npm install
```

### 3. Configure the database
In `invoicify-backend/server.js`, update the DB connection config:
```js
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'YOUR_PASSWORD',
  port: 5432,
});
```

### 4. Start the backend
```bash
cd invoicify-backend
node server.js
# API running at http://localhost:3001
```

### 5. Start the frontend
```bash
npm start
# App running at http://localhost:3000
```

---

## Project Structure

```
invoicify/
├── invoicify-backend/     # Express + PostgreSQL API
│   ├── server.js
│   └── package.json
├── public/
├── src/
│   ├── components/        # Reusable UI components
│   ├── contexts/          # React Context (Auth, Data)
│   ├── pages/             # Route-level page components
│   └── utils/             # PDF generation utilities
├── package.json
└── README.md
```

---

## License

MIT
