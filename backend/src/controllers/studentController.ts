import { Request, Response, NextFunction } from 'express';
import { Student } from '../models/Student';
import { User } from '../models/User';
import logger from '../utils/logger';
import { validationResult } from 'express-validator';

export const getAllStudents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const students = await Student.findAll({
      include: [{ model: User, as: 'user', attributes: ['email'] }],
    });

    res.json({
      success: true,
      data: students,
    });
  } catch (error) {
    logger.error('Get all students error:', error);
    next(error);
  }
};

export const getStudentById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id, {
      include: [{ model: User, as: 'user', attributes: ['email'] }],
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    logger.error('Get student by ID error:', error);
    next(error);
  }
};

export const createStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array(),
      });
    }

    const { firstName, lastName, email, phone, department, admissionDate } = req.body;

    // Check if student with email already exists
    const existingStudent = await Student.findOne({ where: { email } });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Student with this email already exists',
      });
    }

    // Create user first
    const user = await User.create({
      email,
      password: 'defaultPassword123', // Default password, should be changed
      role: 'student',
    });

    // Create student
    const student = await Student.create({
      userId: user.id,
      firstName,
      lastName,
      email,
      phone,
      department,
      admissionDate: admissionDate || new Date(),
    });

    logger.info(`Student created: ${student.email}`);

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student,
    });
  } catch (error) {
    logger.error('Create student error:', error);
    next(error);
  }
};

export const updateStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, phone, department } = req.body;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    await student.update({
      firstName: firstName || student.firstName,
      lastName: lastName || student.lastName,
      phone: phone || student.phone,
      department: department || student.department,
    });

    logger.info(`Student updated: ${student.email}`);

    res.json({
      success: true,
      message: 'Student updated successfully',
      data: student,
    });
  } catch (error) {
    logger.error('Update student error:', error);
    next(error);
  }
};

export const deleteStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    // Delete associated user
    if (student.userId) {
      await User.destroy({ where: { id: student.userId } });
    }

    await student.destroy();

    logger.info(`Student deleted: ${student.email}`);

    res.json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    logger.error('Delete student error:', error);
    next(error);
  }
};

export const searchStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const students = await Student.findAll({
      where: {
        $or: [
          { id: Number(query) },
          { email: { $like: `%${query}%` } },
          { firstName: { $like: `%${query}%` } },
          { lastName: { $like: `%${query}%` } },
        ],
      },
      include: [{ model: User, as: 'user', attributes: ['email'] }],
    });

    res.json({
      success: true,
      data: students,
    });
  } catch (error) {
    logger.error('Search student error:', error);
    next(error);
  }
};
