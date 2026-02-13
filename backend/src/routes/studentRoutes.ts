import { Router, Request, Response, NextFunction } from 'express';
import { body } from 'express-validator';
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  searchStudent,
} from '../controllers/studentController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Validation rules
const createStudentValidation = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('department').notEmpty().withMessage('Department is required'),
];

const updateStudentValidation = [
  body('firstName').optional().notEmpty().withMessage('First name cannot be empty'),
  body('lastName').optional().notEmpty().withMessage('Last name cannot be empty'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
];

// Routes
router.get('/', authenticate, getAllStudents);
router.get('/search', authenticate, searchStudent);
router.get('/:id', authenticate, getStudentById);
router.post('/', authenticate, authorize(['admin', 'faculty']), createStudentValidation, createStudent);
router.put('/:id', authenticate, authorize(['admin', 'faculty']), updateStudentValidation, updateStudent);
router.delete('/:id', authenticate, authorize(['admin']), deleteStudent);

export default router;
