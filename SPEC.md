# College Management System (CMIS) - Specification Document

## 1. Project Overview

### Project Name
College Management Information System (CMIS)

### Project Type
Full-stack Web Application

### Core Functionality
A comprehensive software solution for managing day-to-day activities in a college/university, including student information, marks, courses, fees, and user authentication.

### Technology Stack
- **Frontend**: React 18 with TypeScript, React Router v6
- **Backend**: Node.js with Express.js
- **Database**: SQLite with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **API Documentation**: Swagger/OpenAPI
- **Build Tool**: Vite (frontend), npm (backend)

---

## 2. UI/UX Specification

### Layout Structure

#### Pages/Views
1. **Login Page** - User authentication
2. **Registration Page** - New user registration
3. **Dashboard** - Overview with navigation
4. **Student Marks Details** - Search and display marks
5. **Course Details** - Display all courses and particulars
6. **Fees Details** - Display fee paid, balance due

#### Layout Components
- **Header**: Logo, navigation menu, user profile/logout
- **Sidebar**: Navigation links (for dashboard)
- **Main Content Area**: Dynamic content based on route
- **Footer**: Copyright information

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary**: #2563EB (Blue - trust **Secondary**: #, education)
-1E293B (Dark slate - professionalism)
- **Accent**: #10B981 (Emerald green - success)
- **Error**: #EF4444 (Red)
- **Warning**: #F59E0B (Amber)
- **Background**: #F8FAFC (Light gray)
- **Surface**: #FFFFFF (White)
- **Text Primary**: #1E293B
- **Text Secondary**: #64748B

#### Typography
- **Font Family**: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- **Headings**:
  - H1: 32px, font-weight: 700
  - H2: 24px, font-weight: 600
  - H3: 20px, font-weight: 600
- **Body**: 16px, font-weight: 400
- **Small**: 14px, font-weight: 400

#### Spacing System
- Base unit: 4px
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- XXL: 48px

#### Visual Effects
- **Border Radius**: 8px (cards), 4px (buttons/inputs)
- **Shadows**:
  - Card: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)
  - Elevated: 0 10px 15px -3px rgba(0,0,0,0.1)
- **Transitions**: 150ms ease-in-out

### Components

#### Buttons
- **Primary**: Blue background (#2563EB), white text
- **Secondary**: White background, blue border
- **Danger**: Red background (#EF4444), white text
- **States**: hover (darken 10%), disabled (opacity 0.5)

#### Form Inputs
- Border: 1px solid #E2E8F0
- Focus: Blue border (#2563EB), shadow ring
- Error: Red border (#EF4444)
- Padding: 12px 16px

#### Cards
- White background
- Border radius: 8px
- Shadow: card shadow
- Padding: 24px

#### Tables
- Striped rows (alternating #F8FAFC)
- Hover state: #F1F5F9
- Header: #E2E8F0 background

---

## 3. Functionality Specification

### Core Features

#### 3.1 User Authentication
- **Registration**:
  - Email (required, valid email format)
  - Password (required, min 6 characters)
  - Confirm Password (required, must match)
  - Role selection (Student/Faculty/Admin)
- **Login**:
  - Email and Password
  - JWT token generation (expires in 24 hours)
  - Token stored in localStorage
- **Logout**: Clear token, redirect to login

#### 3.2 Student Marks Details
- **Search Functionality**:
  - Search by student ID or email
  - Display marks for each subject
- **Fields**:
  - Student ID
  - Student Name
  - Course Name
  - Subject
  - Internal Marks
  - External Marks
  - Total Marks
  - Grade

#### 3.3 Course Details
- **List View**:
  - Course ID
  - Course Name
  - Duration
  - Description
  - Fees
  - Departments offering

#### 3.4 Fees Details
- **Student Fees**:
  - Student ID
  - Student Name
  - Total Fees
  - Paid Amount
  - Balance Due
  - Payment History

### API Endpoints

#### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/profile` - Get current user profile

#### Students
- `GET /api/v1/students` - List all students
- `GET /api/v1/students/:id` - Get student by ID
- `POST /api/v1/students` - Create student (Admin)
- `PUT /api/v1/students/:id` - Update student (Admin)
- `DELETE /api/v1/students/:id` - Delete student (Admin)

#### Marks
- `GET /api/v1/marks` - List all marks
- `GET /api/v1/marks/student/:studentId` - Get marks by student
- `POST /api/v1/marks` - Add marks (Faculty/Admin)
- `PUT /api/v1/marks/:id` - Update marks (Faculty/Admin)

#### Courses
- `GET /api/v1/courses` - List all courses
- `GET /api/v1/courses/:id` - Get course by ID

#### Fees
- `GET /api/v1/fees` - List all fee records
- `GET /api/v1/fees/student/:studentId` - Get fees by student
- `POST /api/v1/fees` - Add fee payment (Admin)
- `PUT /api/v1/fees/:id` - Update fee record (Admin)

### Data Models

#### User
```
typescript
{
  id: number;
  email: string;
  password: string;
  role: 'student' | 'faculty' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}
```

#### Student
```
typescript
{
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  admissionDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Course
```
typescript
{
  id: number;
  name: string;
  code: string;
  duration: string;
  description: string;
  fees: number;
  department: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Marks
```
typescript
{
  id: number;
  studentId: number;
  courseId: number;
  subject: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Fees
```
typescript
{
  id: number;
  studentId: number;
  totalFees: number;
  paidAmount: number;
  balanceDue: number;
  paymentDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 4. Project Structure

```
college-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── studentController.ts
│   │   │   ├── marksController.ts
│   │   │   ├── courseController.ts
│   │   │   └── feesController.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   └── errorHandler.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Student.ts
│   │   │   ├── Course.ts
│   │   │   ├── Marks.ts
│   │   │   └── Fees.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── studentRoutes.ts
│   │   │   ├── marksRoutes.ts
│   │   │   ├── courseRoutes.ts
│   │   │   └── feesRoutes.ts
│   │   ├── utils/
│   │   │   └── jwt.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   └── Table.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Layout.tsx
│   │   │   └── auth/
│   │   │       ├── LoginForm.tsx
│   │   │       └── RegisterForm.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Marks.tsx
│   │   │   ├── Courses.tsx
│   │   │   └── Fees.tsx
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   └── authService.ts
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

---

## 5. Acceptance Criteria

### Authentication
- [ ] User can register with email, password, and role
- [ ] User cannot register with existing email (shows error message)
- [ ] User can login with valid credentials
- [ ] Invalid credentials show appropriate error message
- [ ] JWT token is generated on successful login
- [ ] Token expires after 24 hours
- [ ] User can logout successfully

### Student Marks
- [ ] User can search marks by student ID
- [ ] Marks are displayed in a table format
- [ ] Internal, external, and total marks are shown
- [ ] Grade is calculated and displayed

### Course Details
- [ ] All courses are displayed in a list/grid
- [ ] Course details (name, duration, fees, description) are shown

### Fees Details
- [ ] Fee details are displayed for students
- [ ] Total fees, paid amount, and balance are shown
- [ ] Payment history is visible

### General
- [ ] Application is responsive (mobile, tablet, desktop)
- [ ] Error messages are user-friendly
- [ ] API documentation is accessible via Swagger
- [ ] Application handles loading states
- [ ] Application handles error states gracefully

---

## 6. Implementation Notes

### Security
- Passwords are hashed using bcrypt
- JWT tokens include expiration
- API endpoints are protected with authentication middleware
- Role-based access control is implemented

### Logging
- Backend logs all API requests and responses
- Errors are logged with stack traces
- Logs are formatted with timestamps

### API Versioning
- All endpoints use `/api/v1/` prefix
- Versioning allows future upgrades without breaking existing clients

### Error Handling
- All errors return appropriate HTTP status codes
- Error messages are user-friendly (not technical)
- Errors are logged for debugging purposes
