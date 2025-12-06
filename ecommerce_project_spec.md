# Full-Stack E-Commerce System (React + Node + MongoDB + Chapa)

## PROJECT GOAL

Build a secure, scalable, multi-role e-commerce platform with Admin,
Manager, and Customer roles.\
Technologies: **React.js, Node.js, Express.js, MongoDB, JWT Auth, Chapa
Payment API**.

## SYSTEM ROLES & PERMISSIONS

### 1. ADMIN

-   Login + manage own account\
-   CRUD Managers\
-   Manage Customers\
-   CRUD Products\
-   Approve/reject orders\
-   View sales, pending, shipped\
-   Daily reports (tables + charts)\
-   Manage comments + reply\
-   Manager activity logs\
-   Tracking numbers: `TANA-[YYYYMMDD]-[4DIGIT]`

### 2. MANAGER

-   Login\
-   Manage profile\
-   Add items\
-   Approve orders\
-   Handle shipping\
-   Manage comments + reply

### 3. CUSTOMER

-   Register + profile management\
-   Browse products\
-   Add to cart\
-   Checkout with **Chapa**\
-   Track orders\
-   Cancel orders\
-   Simple dashboard

## CORE FEATURES

### Frontend (React)

-   Responsive design\
-   Product browsing + categories\
-   Search\
-   Header + Footer\
-   Cart / Checkout / Payment / Tracking\
-   Comments\
-   Dashboards (Admin, Manager, Customer)\
-   GitHub dashboard template integration

### Backend (Node)

APIs for: - Auth (JWT) - Products (CRUD) - Orders (payment, verify,
tracking) - Comments - Reports - User management - Activity logs

## DATABASE STRUCTURE

Models: - User\
- Product\
- Order\
- Cart\
- Comment\
- Tracking\
- ActivityLog\
- DailyReport

## PAYMENT (CHAPA)

-   Payment initialization\
-   Callback / return\
-   Payment verification\
-   Order update

## SCOPE EXCLUDED

-   Multi-vendor\
-   Coupons\
-   Logistics\
-   Mobile app

## WHAT CURSOR SHOULD GENERATE

1.  Folder structure\
2.  Backend routes\
3.  Mongoose models\
4.  React pages\
5.  Dashboards\
6.  Role protection\
7.  Chapa payment flow\
8.  Tracking system\
9.  Responsive UI

## INSTRUCTION TO CURSOR

Use all above requirements to generate full backend + frontend code with
clean architecture and best security practices.
