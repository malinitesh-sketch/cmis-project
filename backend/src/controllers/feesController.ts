import { Request, Response, NextFunction } from 'express';
import { Fees } from '../models/Fees';
import { Student } from '../models/Student';
import logger from '../utils/logger';

export const getAllFees = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const fees = await Fees.findAll({
      include: [{ model: Student, as: 'student', attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });

    res.json({
      success: true,
      data: fees,
    });
  } catch (error) {
    logger.error('Get all fees error:', error);
    next(error);
  }
};

export const getFeesByStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { studentId } = req.params;

    const fees = await Fees.findAll({
      where: { studentId },
      include: [{ model: Student, as: 'student', attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });

    if (fees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No fees record found for this student',
      });
    }

    res.json({
      success: true,
      data: fees,
    });
  } catch (error) {
    logger.error('Get fees by student error:', error);
    next(error);
  }
};

export const createFees = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { studentId, totalFees, paidAmount, paymentDate } = req.body;

    // Check if student exists
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    // Create fees record
    const fees = await Fees.create({
      studentId,
      totalFees: totalFees || 0,
      paidAmount: paidAmount || 0,
      paymentDate: paymentDate || new Date(),
    });

    logger.info(`Fees record created for student: ${studentId}`);

    res.status(201).json({
      success: true,
      message: 'Fees record created successfully',
      data: fees,
    });
  } catch (error) {
    logger.error('Create fees error:', error);
    next(error);
  }
};

export const updateFees = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { totalFees, paidAmount, paymentDate } = req.body;

    const fees = await Fees.findByPk(id);

    if (!fees) {
      return res.status(404).json({
        success: false,
        message: 'Fees record not found',
      });
    }

    await fees.update({
      totalFees: totalFees !== undefined ? totalFees : fees.totalFees,
      paidAmount: paidAmount !== undefined ? paidAmount : fees.paidAmount,
      paymentDate: paymentDate || fees.paymentDate,
    });

    logger.info(`Fees record updated: ${id}`);

    res.json({
      success: true,
      message: 'Fees record updated successfully',
      data: fees,
    });
  } catch (error) {
    logger.error('Update fees error:', error);
    next(error);
  }
};

export const deleteFees = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const fees = await Fees.findByPk(id);

    if (!fees) {
      return res.status(404).json({
        success: false,
        message: 'Fees record not found',
      });
    }

    await fees.destroy();

    logger.info(`Fees record deleted: ${id}`);

    res.json({
      success: true,
      message: 'Fees record deleted successfully',
    });
  } catch (error) {
    logger.error('Delete fees error:', error);
    next(error);
  }
};

export const searchFees = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const student = await Student.findOne({
      where: {
        $or: [
          { id: Number(query) },
          { email: { $like: `%${query}%` } },
          { firstName: { $like: `%${query}%` } },
          { lastName: { $like: `%${query}%` } },
        ],
      },
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    const fees = await Fees.findAll({
      where: { studentId: student.id },
      include: [{ model: Student, as: 'student', attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });

    res.json({
      success: true,
      data: fees,
    });
  } catch (error) {
    logger.error('Search fees error:', error);
    next(error);
  }
};
