import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface MarksAttributes {
  id: number;
  studentId: number;
  courseId: number;
  subject: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MarksCreationAttributes extends Optional<MarksAttributes, 'id'> {}

export class Marks extends Model<MarksAttributes, MarksCreationAttributes> implements MarksAttributes {
  public id!: number;
  public studentId!: number;
  public courseId!: number;
  public subject!: string;
  public internalMarks!: number;
  public externalMarks!: number;
  public totalMarks!: number;
  public grade!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Marks.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'students',
        key: 'id',
      },
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'courses',
        key: 'id',
      },
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    internalMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 100,
      },
    },
    externalMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 100,
      },
    },
    totalMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    grade: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'F',
    },
  },
  {
    sequelize,
    modelName: 'Marks',
    tableName: 'marks',
    hooks: {
      beforeSave: (marks: Marks) => {
        // Calculate total marks
        marks.totalMarks = marks.internalMarks + marks.externalMarks;
        
        // Calculate grade
        if (marks.totalMarks >= 90) {
          marks.grade = 'A+';
        } else if (marks.totalMarks >= 80) {
          marks.grade = 'A';
        } else if (marks.totalMarks >= 70) {
          marks.grade = 'B+';
        } else if (marks.totalMarks >= 60) {
          marks.grade = 'B';
        } else if (marks.totalMarks >= 50) {
          marks.grade = 'C';
        } else if (marks.totalMarks >= 40) {
          marks.grade = 'D';
        } else {
          marks.grade = 'F';
        }
      },
    },
  }
);

export default Marks;
