# RK-CRM — HR, Payroll & ERP Portal

A full-stack HR / payroll / CRM web app with separate **Admin (HR)** and **Employee** workspaces.
Built with **Node.js, Express, MongoDB (Mongoose) and JWT auth**, deployed on Render.

**Live demo:** https://YOUR-APP.onrender.com

> The free Render instance sleeps when idle, so the first load can take 30–60 seconds. Please wait for the login screen.

## Try it in one click (no sign-up)

Open the live link and press one of the **Demo Login** buttons on the sign-in screen, or enter the credentials manually:

| Role | Email | Password |
|------|-------|----------|
| HR Admin | `demo.hr@rk-crm.com` | `Demo@1234` |
| Employee | `demo.employee@rk-crm.com` | `Demo@1234` |

These are shared, public demo accounts filled with sample data. Demo mode is **read-only** and each demo session lasts **30 minutes**, so you can explore every screen safely. To try the create / edit / delete features, run the project locally (see below).

## Screenshots

| Login with demo access | HR dashboard |
|---|---|
| ![Login](docs/screenshots/login.png) | ![HR Dashboard](docs/screenshots/hr-dashboard.png) |

| Payroll with attendance deductions | Employee workspace |
|---|---|
| ![Payroll](docs/screenshots/payroll.png) | ![Employee Workspace](docs/screenshots/employee-workspace.png) |

## Features

**HR / Admin**
- Dashboard KPIs: headcount, payroll, projects, assets, attendance, pipeline value, pending leaves
- Employee and department management
- Client projects with milestone checklists and live progress
- Hardware asset tracking and assignment
- Attendance logs with manual punch correction
- Payroll: payslips with automatic missed-day salary deduction
- CRM sales pipeline (deal stages and values)
- Leave approval workflow with automatic email notifications
- Internal mail center with optional SMTP delivery

**Employee**
- Clock in / clock out punch card
- Attendance history
- Assigned projects and task checklist
- Assigned hardware assets
- Leave requests and status tracking
- Personal payslips and an HR mail inbox

## Tech stack

- **Backend:** Node.js, Express, Mongoose (MongoDB), JSON Web Tokens, Nodemailer
- **Frontend:** Vanilla HTML / CSS / JavaScript (glassmorphism UI, no framework)
- **Hosting:** Render + MongoDB Atlas

## Run locally

```bash
git clone https://github.com/YOUR-USERNAME/Rk-CRM.git
cd Rk-CRM
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
PORT=5002
# Optional SMTP for real emails
# SMTP_HOST=
# SMTP_PORT=587
# SMTP_USER=
# SMTP_PASS=
```

```bash
npm start
```

Open `http://localhost:5002`. The demo accounts and sample data are created automatically on first start.

## Project structure

```
server.js               Express API, models, auth, seed data
index.html              Login / registration
hr.html                 Admin command center
employee-dashboard.html Employee workspace
```

## Author

**Ranjith Kumar S** — B.Tech Information Technology
