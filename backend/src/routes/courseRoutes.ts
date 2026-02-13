import { Router, Request, Response, NextFunction } from 'express';
import { body } from 'express-validator';
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from '../controllers/courseController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Validation rules
const createCourseValidation = [
  body('name').notEmpty().withMessage('Course name is required'),
  body('code').notEmpty().withMessage('Course code is required'),
  body('duration').notEmpty().withMessage('Duration is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('fees').optional().isFloat({ min: 0 }).withMessage('Fees must be a positive number'),
];

const updateCourseValidation = [
  body('name').optional().notEmpty().withMessage('Course name cannot be empty'),
  body('code').optional().notEmpty().withMessage('Course code cannot be empty'),
  body('duration').optional().notEmpty().withMessage('Duration cannot be empty'),
  body('fees').optional().isFloat({ min: 0 }).withMessage('Fees must be a positive number'),
];

// Routes
router.get('/', authenticate, getAllCourses);
router.get('/:id', authenticate, getCourseById);
router.post('/', authenticate, authorize(['admin']), createCourseValidation, createCourse);
router.put('/:id', authenticate, authorize(['admin']), updateCourseValidation, updateCourse);
router.delete('/:id', authenticate, authorize(['admin']), deleteCourse);

export default router;
