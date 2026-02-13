export interface User {
  id: number;
  email: string;
  role: 'student' | 'faculty' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: {
    user: User;
    token: string;
  };
}

export interface Student {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  admissionDate: string;
}

export interface Course {
  id: number;
  name: string;
  code: string;
  duration: string;
  description: string;
  fees: number;
  department: string;
}

export interface Marks {
  id: number;
  studentId: number;
  courseId: number;
  subject: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  student?: Student;
  course?: Course;
}

export interface Fees {
  id: number;
  studentId: number;
  totalFees: number;
  paidAmount: number;
  balanceDue: number;
  paymentDate: string;
  student?: Student;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any[];
}
