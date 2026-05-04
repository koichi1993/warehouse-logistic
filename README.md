# WarehouseFlow API

WarehouseFlow API is a backend system for logistics, warehouse inventory, product management, stock movement tracking, and order processing.

This project was built to demonstrate a production-style backend architecture using NestJS, PostgreSQL, Prisma, Redis, JWT authentication, role-based access control, API validation, rate limiting, and Swagger documentation.

## Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- Redis
- JWT Authentication
- Role-Based Access Control
- Swagger API Docs
- Class Validator
- NestJS Throttler

## Main Features

- User registration and login
- JWT authentication
- Admin, manager, and staff roles
- Protected routes
- Product CRUD
- Warehouse management
- Inventory tracking
- Add, remove, and transfer stock
- Stock movement audit history
- Order creation
- Automatic stock deduction when orders are created
- Dashboard analytics
- Redis caching for dashboard data
- API rate limiting
- Global validation and clean error responses
- Swagger API documentation

## Project Architecture

```txt
src
 ├── auth
 ├── users
 ├── products
 ├── warehouses
 ├── inventory
 ├── orders
 ├── dashboard
 ├── redis
 ├── prisma
 └── main.ts