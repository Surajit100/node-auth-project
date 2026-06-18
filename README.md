# Node.js Authentication API

A simple authentication system built with Node.js, Express, MongoDB, JWT, and bcrypt.

## Features

- User Registration
- User Login
- Password Hashing with bcrypt
- JWT Authentication
- Protected Profile Route

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- dotenv

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/node-auth-project.git
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
MONGO_URL=my_mongodb_connection_string
JWT_SECRET=my_secret_key
```

Run the project:

```bash
npm start
```

or

```bash
npx nodemon index.js
```

## API Endpoints

### Register

POST /register

```json
{
  "username": "surajit",
  "email": "surajit@gmail.com",
  "password": "123456"
}
```

### Login

POST /login

```json
{
  "email": "surajit@gmail.com",
  "password": "123456"
}
```

### Profile

GET /profile

Header:

```text
Authorization: MY_JWT_TOKEN
```

## Author

Surajit Bhattacharjee
