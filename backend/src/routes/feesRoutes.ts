import { Router, Request, Response, NextFunction } from 'express';
import { body } from 'express-validator';
import {
  getAllFees,
  getFeesByStudent,
  createFees,
  updateFees,
  deleteFees,
  searchFees,
} from '../controllers/feesController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Validation rules
const createFeesValidation = [
  body('studentId').isInt({ min: 1 }).withMessage('Valid student ID is required'),
  body('totalFees').isFloat({ min: 0 }).withMessage('Total fees must be a positive number'),
  body('paidAmount').optional().isFloat({ min: 0 }).withMessage('Paid amount must be a positive number'),
];

const updateFeesValidation = [
  body('totalFees').optional().isFloat({ min: 0 }).withMessage('Total fees must be a positive number'),
  body('paidAmount').optional().isFloat({ min: 0 }).withMessage('Paid amount must be a positive number'),
];

// Routes
router.get('/', authenticate, getAllFees);
router.get('/search', authenticate, searchFees);
router.get('/student/:studentId', authenticate, getFeesByStudent);
router.post('/', authenticate, authorize(['admin']), createFeesValidation, createFees);
router.put('/:id', authenticate, authorize(['admin']), updateFeesValidation, updateFees);
router.delete('/:id', authenticate, authorize(['admin']), deleteFees);

export default router;
