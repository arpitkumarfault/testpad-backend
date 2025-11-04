# 🧠 TestPad Backend API

Smart Online Examination & Learning Platform - Backend Server

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)

## ✨ Features

- 🔐 **JWT Authentication** - Secure user authentication
- 👥 **Role-Based Access Control** - Student, Teacher, Admin roles
- 📝 **Test Management** - Create, update, delete tests
- ✅ **Auto-Evaluation** - Automatic grading for MCQ tests
- 📊 **Analytics Dashboard** - Performance tracking and reports
- ⚡ **Real-time Features** - Socket.IO for live exam monitoring
- 📧 **Email Notifications** - Automated email alerts
- 🔒 **Security** - Rate limiting, helmet, CORS protection

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **File Upload**: Cloudinary
- **Email**: Nodemailer
- **Real-time**: Socket.IO
- **Security**: Helmet, express-rate-limit

## 🚀 Installation

### Prerequisites
- Node.js v16 or higher
- MongoDB v5 or higher
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd testpad-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start MongoDB**
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas cloud database
```

5. **Run development server**
```bash
npm run dev
```

The server will start at `http://localhost:5000`

## 📁 Project Structure

```
testpad-backend/
├── src/
│   ├── config/           # Configuration files
│   │   ├── database.js
│   │   ├── cloudinary.js
│   │   └── constants.js
│   ├── models/           # Mongoose schemas
│   │   ├── User.js
│   │   ├── Test.js
│   │   ├── Question.js
│   │   └── Submission.js
│   ├── controllers/      # Request handlers
│   │   ├── authController.js
│   │   ├── testController.js
│   │   └── ...
│   ├── routes/           # API routes (centralized)
│   │   ├── index.js      # Main route export
│   │   ├── authRoutes.js
│   │   └── ...
│   ├── middlewares/      # Custom middlewares
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   └── ...
│   ├── services/         # Business logic
│   │   ├── emailService.js
│   │   ├── evaluationService.js
│   │   └── ...
│   ├── utils/            # Helper functions
│   │   ├── apiResponse.js
│   │   ├── asyncHandler.js
│   │   └── ...
│   ├── validators/       # Input validation
│   │   ├── authValidator.js
│   │   └── ...
│   └── app.js           # Express app setup
├── tests/               # Test files
├── uploads/             # Temporary uploads
├── logs/                # Application logs
├── server.js            # Entry point
├── package.json
└── .env.example

```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Students
- `GET /api/students/dashboard` - Student dashboard
- `GET /api/students/tests` - Available tests
- `GET /api/students/results` - Student results

### Teachers
- `GET /api/teachers/dashboard` - Teacher dashboard
- `POST /api/teachers/tests` - Create new test
- `GET /api/teachers/tests` - Get all tests
- `PUT /api/teachers/tests/:id` - Update test
- `DELETE /api/teachers/tests/:id` - Delete test

### Admin
- `GET /api/admin/dashboard` - Admin dashboard
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `GET /api/admin/analytics` - Platform analytics

### Tests
- `GET /api/tests` - Get all published tests
- `GET /api/tests/:id` - Get test by ID
- `POST /api/tests` - Create test (Teacher/Admin)
- `PUT /api/tests/:id` - Update test (Teacher/Admin)
- `DELETE /api/tests/:id` - Delete test (Teacher/Admin)

### Submissions
- `POST /api/submissions` - Submit test
- `GET /api/submissions` - Get user submissions
- `GET /api/submissions/:id` - Get submission by ID

### Analytics
- `GET /api/analytics/test/:testId` - Test analytics
- `GET /api/analytics/student/:studentId` - Student analytics

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/testpad
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

See `.env.example` for complete list of environment variables.

## 🧪 Testing

```bash
npm test
```

## 📝 License

MIT License

## 👨‍💻 Author

Your Name

---

**Happy Coding! 🚀**
