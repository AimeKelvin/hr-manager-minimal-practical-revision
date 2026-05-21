# 🚘 MK Cars HR Management System

Minimal fullstack HR management platform for managing employees, departments, posts, and employee accounts.

<p align="center">
  <img src="./assets/dashboard.png" width="90%" />
</p>

---

## ✨ Features

- 🔐 HR Admin Authentication
- 👨‍💼 Employee Authentication
- 🧾 Employee Management
- 🏢 Post / Department Management
- 👤 User Account Management
- 📄 Employee Self-Service Profile
- ⚡ Session-Based Authentication
- 📱 Fully Responsive UI
- 🎨 Clean Apple-Inspired Interface

---

# 🖼️ UI Preview

## 🔑 Authentication

<p align="center">
  <img src="./assets/login1.png" width="45%" />
  <img src="./assets/login2.png" width="45%" />
</p>

---

## 📊 Dashboard

<p align="center">
  <img src="./assets/dashboard.png" width="85%" />
</p>

---

## 👨‍💼 Employee Management

<p align="center">
  <img src="./assets/ed.png" width="85%" />
</p>

---

## 👥 User Accounts

<p align="center">
  <img src="./assets/users.png" width="85%" />
</p>

---

## 🧑 Employee Profile

<p align="center">
  <img src="./assets/profile1.png" width="30%" />
  <img src="./assets/profile2.png" width="30%" />
  <img src="./assets/profile3.png" width="30%" />
</p>

---

# 🛠️ Tech Stack

| Frontend | Backend | Database | Styling |
|----------|----------|----------|----------|
| React + Vite | Express.js | MySQL | Tailwind CSS |

---

# 🗂️ Database Structure

```sql
Admins
mk_post
mk_employees
mk_user
```

---

# 🔐 Default Credentials

## HR Admin

```txt
Username: hradmin
Password: admin123
```

## Seeded Employee

```txt
Username: kelvin
Password: employee123
```

---

# ⚙️ Setup Guide

## 1️⃣ Database

```bash
mysql -u root -p < schema.sql
```

---

## 2️⃣ Backend Setup

```bash
cd backend-project
npm install
npm run dev
```

Backend runs on:

```txt
http://localhost:1000
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# 📁 Project Structure

```txt
root
├── backend-project
├── frontend
├── assets
├── schema.sql
└── README.md
```

---

# 🚀 System Modules

- Dashboard Analytics
- Employee CRUD
- User Account CRUD
- Employee Profile Management
- Authentication System
- Responsive Admin Layout

---

# 📱 UI Philosophy

Designed with a minimal Apple-style aesthetic:

- Clean spacing
- Soft shadows
- Rounded layouts
- Neutral color palette
- Mobile-first responsiveness
- Minimal distractions

---

# 📄 License

MIT License

Built by HOL Ltd.