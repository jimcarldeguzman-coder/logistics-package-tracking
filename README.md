
# Logistics Package Tracking Backend System

A RESTful backend system developed using NestJS, TypeORM, and MySQL for managing logistics packages, deliveries, tracking events, users, and delivery addresses.

## Project Information

- **Institution:** Cavite State University - Imus Campus
- **Course:** ITEC 116
- **Instructor:** John Vincent A. Dallego
- **Developer:** Jim Carl De Guzman

## Technologies Used

- NestJS
- TypeScript
- TypeORM
- MySQL
- JWT Authentication
- Passport
- bcrypt
- Postman
- Git and GitHub

## Main Features

- User registration and login
- JWT-based authentication
- Package management
- Delivery management
- Package tracking events
- User management
- Delivery address management
- Relational database relationships

## API Modules

| Module | Operations |
|---|---|
| Authentication | Register, Login, Profile |
| Packages | Create, Read, Update, Delete |
| Deliveries | Create, Read, Update, Delete |
| Tracking Events | Create, Read |
| Addresses | Create, Read, Update, Delete |
| Users | Create, Read, Update, Delete |

## Database

Database name: `logistics_tracking`

Main tables:
- users
- packages
- deliveries
- tracking_events
- delivery_addresses

## Installation and Setup

1. Clone the repository:

   `git clone https://github.com/jimcarldeguzman-coder/logistics-package-tracking.git`

2. Navigate to the project directory:

   `cd logistics-package-tracking`

3. Install dependencies:

   `npm install`

4. Create a `.env` file and configure your MySQL connection.

5. Start the development server:

   `npm run start:dev`

The backend runs locally on port 3000.

## API Base URL

`http://localhost:3000/api/v1`

## API Testing

Postman is used to test the REST API endpoints and verify request and response behavior.

## Security

- Password hashing using bcrypt
- JWT-based authentication
- Environment variables for sensitive configuration
- Protected authenticated profile endpoint

## Repository

https://github.com/jimcarldeguzman-coder/logistics-package-tracking

## Academic Project

Developed for ITEC 116 - Systems Integration Backend Prototype.
