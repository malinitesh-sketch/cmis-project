import { Request, Response, NextFunction } from 'express';
import { Marks } from '../models/Marks';
import { Student } from '../models/Student';
import { Course } from '../models/Course';
import logger from '../utils/logger';
import { validationResult } from 'express-validator';

export const getAllMarks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const marks = await Marks.findAll({
      include: [
        { model: Student, as: 'student', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Course, as: 'course', attributes: ['id', 'name', 'code'] },
      ],
    });

    res.json({
      success: true,
      data: marks,
    });
  } catch (error) {
    logger.error('Get all marks error:', error);
    next(error);
  }
};

export const getMarksByStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { studentId } = req.params;

    const marks = await Marks.findAll({
      where: { studentId },
      include: [
        { model: Student, as: 'student', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Course, as: 'course', attributes: ['id', 'name', 'code'] },
      ],
    });

    if (marks.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No marks found for this student',
      });
    }

    res.json({
      success: true,
      data: marks,
    });
  } catch (error) {
    logger.error('Get marks by student error:', error);
    next(error);
  }
};

export const createMarks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array(),
      });
    }

    const { studentId, courseId, subject, internalMarks, externalMarks } = req.body;

    // Check if student exists
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    // Check if course exists
    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Create marks
    const marks = await Marks.create({
      studentId,
      courseId,
      subject,
      internalMarks: internalMarks || 0,
      externalMarks: externalMarks || 0,
    });

    logger.info(`Marks created for student: ${studentId}`);

    res.status(201).json({
      success: true,
      message: 'Marks created successfully',
      data: marks,
    });
  } catch (error) {
    logger.error('Create marks error:', error);
    next(error);
  }
};

export const updateMarks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { internalMarks, externalMarks } = req.body;

    const marks = await Marks.findByPk(id);

    if (!marks) {
      return res.status(404).json({
        success: false,
        message: 'Marks not found',
      });
    }

    await marks.update({
      internalMarks: internalMarks !== undefined ? internalMarks : marks.internalMarks,
      externalMarks: externalMarks !== undefined ? externalMarks : marks.externalMarks,
    });

    logger.info(`Marks updated: ${id}`);

    res.json({
      success: true,
      message: 'Marks updated successfully',
      data: marks,
    });
  } catch (error) {
    logger.error('Update marks error:', error);
    next(error);
  }
};

export const deleteMarks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const marks = await Marks.findByPk(id);

    if (!marks) {
      return res.status(404).json({
        success: false,
        message: 'Marks not found',
      });
    }

    await marks.destroy();

    logger.info(`Marks deleted: ${id}`);

    res.json({
      success: true,
      message: 'Marks deleted successfully',
    });
  } catch (error) {
    logger.error('Delete marks error:', error);
    next(error);
  }
};

export const searchMarks = async (req: Request, res: Response, next: NextFunction) => {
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

    const marks = await Marks.findAll({
      where: { studentId: student.id },
      include: [
        { model: Student, as: 'student', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Course, as: 'course', attributes: ['id', 'name', 'code'] },
      ],
    });

    res.json({
      success: true,
      data: marks,
    });
  } catch (error) {
    logger.error('Search marks error:', error);
    next(error);
  }
};
