# CareerOrbit – Job Application Tracker

CareerOrbit is a full-stack job application and recruitment platform that connects jobseekers with companies. Jobseekers can discover job opportunities, apply for positions, manage their applications, and track their hiring progress. Companies can create profiles, publish job openings, manage applicants, and handle the recruitment process.

## Features

### 👤 Authentication & Authorization
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication with HTTP-only cookies
- Role-based access control for Jobseekers and Companies
- Protected routes and authorization middleware

### 💼 Jobseeker Features
- Create and manage a professional profile
- Browse and explore available jobs
- View detailed job descriptions and requirements
- Apply for jobs
- View submitted applications
- Track application statuses
- Withdraw applications
- Manage profile information and resume

### 🏢 Company Features
- Create and manage company profiles
- Publish new job openings
- Edit and delete job postings
- Manage published jobs
- View applications received for jobs
- View applicant profiles and application details
- Update application statuses
- Manage the recruitment and interview process

### 📊 Dashboards
- Jobseeker dashboard with application statistics
- Company dashboard with job and applicant statistics
- Recent activity and application tracking

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

### Tools & Services
- Git and GitHub
- REST APIs
- Cookie-based authentication

## Project Structure

```text
CareerOrbit/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── jobs/
│   │   │   ├── applications/
│   │   │   └── dashboard/
│   │   │
│   │   ├── context/
│   │   ├── services/
│   │   ├── pages/
│   │   │   ├── common/
│   │   │   ├── jobseeker/
│   │   │   └── company/
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerOrbit
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any additional environment variables required by your configured services, such as Cloudinary credentials.

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will run at the Vite development URL, usually:

```text
http://localhost:5173
```

The backend will run at:

```text
http://localhost:5000
```

## Application Roles

| Feature | Jobseeker | Company |
|---|:---:|:---:|
| Register and Login | ✓ | ✓ |
| Manage Profile | ✓ | ✓ |
| Browse Jobs | ✓ | ✓ |
| Apply for Jobs | ✓ | — |
| Track Applications | ✓ | — |
| Create Job Postings | — | ✓ |
| Manage Job Postings | — | ✓ |
| View Applicants | — | ✓ |
| Update Application Status | — | ✓ |
| Manage Interviews | — | ✓ |

## Security
- Passwords are hashed before storage.
- Authentication uses JWT tokens stored in HTTP-only cookies.
- Protected API routes require authentication.
- Role-based middleware restricts access to authorized users.
- Users can only manage resources they own.

## Future Improvements
- Advanced job search and filtering
- Email notifications for application updates
- Resume parsing
- Real-time notifications
- Enhanced analytics for companies
- Deployment and production optimization

## Author

Developed as a full-stack web development project to practice frontend development, backend API design, database management, authentication, and real-world application workflows.

---

**CareerOrbit – Connecting Talent with Opportunities.**
