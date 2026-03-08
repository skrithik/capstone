# Secure MERN Authentication System
### Full Stack Authentication with Security Best Practices

**Author:** Sai Skrithik  

---

## Introduction

This project is a secure full-stack authentication system built using the MERN stack (MongoDB, Express.js, React, Node.js). The focus of this implementation is on security best practices including JWT authentication, password hashing, token-based password reset, and Dockerized backend deployment.

---

## Technology Stack

### Backend
- Node.js (v20)
- Express.js
- MongoDB (v6.0)
- Mongoose
- JWT (JSON Web Token)
- bcrypt (Password Hashing)
- crypto (Secure Reset Token Generation)
- Helmet (Security Headers)
- Express Rate Limit
- Docker

### Frontend
- React (Vite)
- React Router DOM
- Material UI (MUI)
- Axios
- jsPDF (PDF generation)

---

## System Architecture

```
Frontend (React - 5173)
        ↓
Backend API (Node/Express - 5000)
        ↓
MongoDB (Docker)
```

---

## Security Features

1. Password hashing using bcrypt.
2. JWT-based authentication.
3. Protected backend routes using middleware.
4. Protected frontend routes.
5. Password reset token:
   - Generated using `crypto.randomBytes()`
   - Hashed using SHA-256 before storing in database.
   - Expires after 15 minutes.
6. Rate limiting to prevent brute-force attacks.
7. Helmet middleware for secure HTTP headers.
8. Environment variable configuration.

---

## Authentication Flow

1. User registers with email and password.
2. Password is hashed using bcrypt before storage.
3. User logs in and receives a JWT token.
4. Token is used to access protected routes.
5. User can request password reset.
6. Secure reset token is generated and hashed.
7. User resets password using valid token.

---

## API Endpoints

### Public Routes

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/forgot-password
POST /api/auth/reset-password/:token
```

### Protected Route

```
GET /api/auth/me
```

---

## Project Structure

```
capstone/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── Dockerfile
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── docker-compose.yml
└── .gitignore
```

---

## Docker Deployment

Backend and MongoDB are containerized using Docker.

### Start Backend

```bash
docker-compose up --build
```

Backend runs on:

```
http://localhost:5000
```

Frontend runs on:

```
http://localhost:5173
```

---

## PDF Generation

The dashboard includes functionality to generate a PDF file containing:
- User name
- Email
- Current timestamp

This is implemented using the `jsPDF` library.

---

## Environment Variables

```
PORT=5000
MONGO_URI=mongodb://mongo:27017/mernsecure
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

**Note:** `.env` files are not committed to GitHub for security reasons.

---

## Learning Outcomes

- Secure authentication design
- Backend route protection
- Frontend protected routing
- Password reset token hashing mechanism
- Docker-based backend deployment
- Full-stack MERN integration

---

## Form Input & PDF Generation

The system includes a dynamic form interface that collects structured user data using different input types.

### Supported Inputs
- Textbox
- Radio buttons
- Date picker
- Dropdown selection

After submission, a PDF document is generated containing the entered information along with the current timestamp and a system header.

The PDF generation is implemented using the **jsPDF** library in the frontend.

---
## Future Improvements

- Store JWT in httpOnly cookies
- Implement refresh token mechanism
- Real email integration via Nodemailer
- Dockerize frontend for production
- Add role-based authorization

---

## Conclusion

This project successfully demonstrates a secure full-stack authentication system using the MERN stack. The implementation emphasizes security best practices, modular design, and containerized deployment, making it suitable for academic demonstration and portfolio presentation.
