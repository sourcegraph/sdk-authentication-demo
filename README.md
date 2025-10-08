# Authentication Project

A Hono.js server application with basic authentication functionality built with TypeScript.

## Project Structure

```
authentication-project/
├── src/
│   ├── services/
│   │   └── authService.ts    # Authentication service with register/login logic
│   ├── routes/
│   │   └── auth.ts            # Authentication routes (/auth)
│   └── index.ts               # Main server file
├── tsconfig.json
├── package.json
└── README.md
```

## Features

- User registration with password hashing (bcrypt)
- User login with JWT authentication
- Text-based login and register pages
- Protected profile page
- In-memory user storage (Map)

## Installation

```bash
bun install
```

## Running the Server

Development mode (with auto-reload):
```bash
bun dev
```

Production mode:
```bash
bun start
```

The server will start on `http://localhost:3000`

## Routes

- `GET /` - Home page
- `GET /auth/login` - Login page
- `POST /auth/login` - Login endpoint
- `GET /auth/register` - Register page
- `POST /auth/register` - Register endpoint
- `GET /auth/profile` - Protected profile page (requires authentication)

## Environment Variables

Copy `.env.example` to `.env` and update the values:

```
JWT_SECRET=your-secret-key-change-in-production
PORT=3000
```

## Usage

1. Visit `http://localhost:3000`
2. Click "Register" to create a new account
3. Login with your credentials
4. Access your profile page after successful login
