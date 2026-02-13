import { Request, Response, NextFunction } from 'express';
import { Course } from '../models/Course';
import logger from '../utils/logger';

export const getAllCourses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const courses = await Course.findAll();

    res.json({
      success: true,
      data: courses,
    });
  } catch (error) {
    logger.error('Get all courses error:', error);
    next(error);
  }
};

export const getCourseById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const course = await Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    logger.error('Get course by ID error:', error);
    next(error);
  }
};

export const createCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, code, duration, description, fees, department } = req.body;

    // Check if course with code already exists
    const existingCourse = await Course.findOne({ where: { code } });
    if (existingCourse) {
      return res.status(400).json({
        success: false,
        message: 'Course with this code already exists',
      });
    }

    const course = await Course.create({
      name,
      code,
      duration,
      description,
      fees: fees || 0,
      department,
    });

    logger.info(`Course created: ${course.name}`);

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course,
    });
  } catch (error) {
    logger.error('Create course error:', error);
    next(error);
  }
};

export const updateCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, duration, description, fees, department } = req.body;

    const course = await Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    await course.update({
      name: name || course.name,
      duration: duration || course.duration,
      description: description || course.description,
      fees: fees !== undefined ? fees : course.fees,
      department: department || course.department,
    });

    logger.info(`Course updated: ${course.name}`);

    res.json({
      success: true,
      message: 'Course updated successfully',
      data: course,
    });
  } catch (error) {
    logger.error('Update course error:', error);
    next(error);
  }
};

export const deleteCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const course = await Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    await course.destroy();

    logger.info(`Course deleted: ${course.name}`);

    res.json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    logger.error('Delete course error:', error);
    next(error);
  }
};
