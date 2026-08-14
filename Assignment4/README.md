# 🏠 RentNest Backend API

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20.x-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-blue?style=for-the-badge&logo=postgresql" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma" />
  <img src="https://img.shields.io/badge/JWT-Authentication-orange?style=for-the-badge&logo=jsonwebtokens" />
</p>

<p align="center">
A modern RESTful backend API for a rental property marketplace where <b>Tenants</b> can discover rental properties, <b>Landlords</b> can manage listings and rental requests, and <b>Admins</b> can oversee the entire platform.
</p>

---

# 📖 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [User Roles](#-user-roles)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Development Workflow](#-development-workflow)
- [API Documentation](#-api-documentation)
- [Authentication](#-authentication)
- [Error Handling](#-error-handling)
- [Deployment](#-deployment)
- [Submission](#-submission)
- [Author](#-author)

---

# 🚀 Project Overview

**RentNest** is a scalable backend application for a rental property management platform built using modern backend technologies and RESTful architecture.

The system supports three different user roles:

- 👤 Tenant
- 🏠 Landlord
- 🛡️ Admin

It provides secure authentication, property management, rental request handling, payment processing, review management, and complete administrative controls.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Access Token
- Refresh Token
- Password Hashing (bcrypt)
- Current User Profile
- Logout

---

## 👤 Tenant Features

- Browse Properties
- Search Properties
- Filter Properties
- View Property Details
- Submit Rental Requests
- View Rental History
- Complete Payments
- Payment History
- Leave Reviews

---

## 🏠 Landlord Features

- Create Property
- Update Property
- Delete Property
- Manage Property Availability
- View Rental Requests
- Approve Requests
- Reject Requests

---

## 🛡️ Admin Features

- View All Users
- Ban / Unban Users
- View All Properties
- Manage Rental Requests
- Platform Management

---

## 💳 Payment

- Create Payment
- Confirm Payment
- Payment History
- Payment Details
- Stripe Ready
- SSLCommerz Ready

---

## 🔒 Security

- JWT Authentication
- Password Encryption
- Protected Routes
- Role-Based Authorization
- Request Validation
- Centralized Error Handling
- Secure Environment Variables

---

# 🛠 Technology Stack

| Technology | Purpose |
|------------|----------|
| Node.js | Runtime |
| Express.js | REST API Framework |
| TypeScript | Static Typing |
| PostgreSQL | Database |
| Prisma ORM | Database ORM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| Stripe / SSLCommerz | Payment Gateway |
| tsup | Bundler |
| Vercel | Deployment |

---

# 🏗 System Architecture

```text
                    Client (Frontend / Postman)

                              │
                              ▼

                     Express REST API

                              │

        ┌─────────────────────┼────────────────────┐
        ▼                     ▼                    ▼

 Authentication        Business Logic        Validation

        │                     │                    │

        └─────────────────────┼────────────────────┘
                              │
                              ▼

                         Prisma ORM

                              │
                              ▼

                         PostgreSQL
```

---

# 👥 User Roles

| Role | Permissions |
|------|-------------|
| Tenant | Browse properties, rent properties, make payments, leave reviews |
| Landlord | Manage properties and rental requests |
| Admin | Manage users, properties and the entire platform |

---

# 📂 Project Structure

```bash
src
│
├── app
│   ├── config
│   ├── middlewares
│   ├── routes
│   ├── modules
│   │   ├── auth
│   │   ├── user
│   │   ├── property
│   │   ├── rental
│   │   ├── payment
│   │   ├── review
│   │   ├── landlord
│   │   └── admin
│   │
│   ├── interfaces
│   ├── errors
│   └── utils
│
├── prisma
│   ├── schema.prisma
│   └── seed.ts
│
├── app.ts
└── server.ts
```

---

# 🚀 Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/rentnest-backend.git
```

```bash
cd rentnest-backend
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure Environment Variables

Create a `.env` file.

```env
NODE_ENV=development

PORT=5000

DATABASE_URL=

JWT_ACCESS_SECRET=
JWT_ACCESS_EXPIRES_IN=1d

JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRES_IN=7d

BCRYPT_SALT_ROUNDS=10

STRIPE_SECRET_KEY=

SSL_STORE_ID=
SSL_STORE_PASSWORD=
SSL_IS_LIVE=false
```

---

## 4. Generate Prisma Client

```bash
npx prisma generate
```

---

## 5. Run Database Migration

```bash
npx prisma migrate dev
```

---

## 6. Seed Database

```bash
npm run seed
```

---

## 7. Start Development Server

```bash
npm run dev
```

---

# ⚙ Development Setup

## Initialize Project

```bash
npm init -y
```

---

## Configure TypeScript

```bash
tsc --init
```

Update `tsconfig.json`

```json
{
  "moduleResolution": "bundler",
  "target": "esnext",
  "lib": ["esnext"],
  "types": ["node"]
}
```

Install Node types.

```bash
npm install -D @types/node
```

---

## Install Prisma

```bash
npm install prisma
```

```bash
npx prisma init
```

Generate Prisma Client.

```bash
npx prisma generate
```

Run Migration.

```bash
npx prisma migrate dev
```

Seed Database.

```bash
npm run seed
```

---

## Configure tsup

Install tsup.

```bash
npm install -D tsup
```

Create `tsup.config.ts`

```ts
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/server.ts"],
  format: ["esm"],
  target: ["esnext"],
  platform: "node",
  outDir: "dist",
  bundle: true,
  minify: true,
  banner: {
    js: `
      import { createRequire } from "module";
      const require = createRequire(import.meta.url);
    `,
  },
});
```

---

## Configure Server for Vercel

```ts
if (config.NODE_ENV !== "production") {
  app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
  });
}
```

---

## Build

```bash
npm run build
```

---

# 🌐 Base URL

### Local

```
http://localhost:5000/api
```

### Production

```
https://your-api.vercel.app/api
```

---

# 📘 API Documentation

All endpoints are documented using Postman.

Example resources include:

- Authentication
- Users
- Properties
- Rentals
- Payments
- Reviews
- Admin

---

# 🔐 Authentication

Protected endpoints require a JWT access token.

Example:

```
Authorization: Bearer <your_access_token>
```

Role-based authorization is enforced for all protected routes.

---

# ❗ Error Handling

Example response format.

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "email",
      "message": "Email already exists"
    }
  ]
}
```

---

# 🚀 Deployment

Build the project.

```bash
npm run build
```

Deploy to Vercel.

```bash
vercel --prod
```

---

# 📋 Development Workflow

```text
Initialize Project
        │
        ▼
Configure TypeScript
        │
        ▼
Initialize Prisma
        │
        ▼
Design Database Schema
        │
        ▼
Run Database Migration
        │
        ▼
Generate Prisma Client
        │
        ▼
Develop REST API
        │
        ▼
Bundle with tsup
        │
        ▼
Deploy to Vercel
```

---

# 📌 Submission

| Item | Link |
|------|------|
| Backend Repository | https://github.com/your-username/rentnest-backend |
| Live API | https://your-api.vercel.app |
| API Documentation | https://documenter.getpostman.com/view/your-id |
| Demo Video | https://drive.google.com/file/d/your-video-id/view |
| Admin Email | admin@example.com |
| Admin Password | ******** |

---

# 👨‍💻 Author

**Borshan**

Computer Science & Engineering Student

Backend Developer

**Tech Stack**

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM

---

<p align="center">
Made with ❤️ using Node.js, Express.js, TypeScript, PostgreSQL & Prisma.
</p>
