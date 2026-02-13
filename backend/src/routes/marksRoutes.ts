import { Router, Request, Response, NextFunction } from 'express';
import { body } from 'express-validator';
import {
  getAllMarks,
  getMarksByStudent,
  createMarks,
  updateMarks,
  deleteMarks,
  searchMarks,
} from '../controllers/marksController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Validation rules
const createMarksValidation = [
  body('studentId').isInt({ min: 1 }).withMessage('Valid student ID is required'),
  body('courseId').isInt({ min: 1 }).withMessage('Valid course ID is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('internalMarks').optional().isInt({ min: 0, max: 100 }).withMessage('Internal marks must be between 0 and 100'),
  body('externalMarks').optional().isInt({ min: 0, max: 100 }).withMessage('External marks must be between 0 and 100'),
];

const updateMarksValidation = [
  body('internalMarks').optional().isInt({ min: 0, max: 100 }).withMessage('Internal marks must be between 0 and 100'),
  body('externalMarks').optional().isInt({ min: 0, max: 100 }).withMessage('External marks must be between 0 and 100'),
];

// Routes
router.get('/', authenticate, getAllMarks);
router.get('/search', authenticate, searchMarks);
router.get('/student/:studentId', authenticate, getMarksByStudent);
router.post('/', authenticate, authorize(['admin', 'faculty']), createMarksValidation, createMarks);
router.put('/:id', authenticate, authorize(['admin', 'faculty']), updateMarksValidation, updateMarks);
router.delete('/:id', authenticate, authorize(['admin']), deleteMarks);

export default router;
