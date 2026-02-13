import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface FeesAttributes {
  id: number;
  studentId: number;
  totalFees: number;
  paidAmount: number;
  balanceDue: number;
  paymentDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface FeesCreationAttributes extends Optional<FeesAttributes, 'id'> {}

export class Fees extends Model<FeesAttributes, FeesCreationAttributes> implements FeesAttributes {
  public id!: number;
  public studentId!: number;
  public totalFees!: number;
  public paidAmount!: number;
  public balanceDue!: number;
  public paymentDate!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Fees.init(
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
    totalFees: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    paidAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    balanceDue: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    paymentDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Fees',
    tableName: 'fees',
    hooks: {
      beforeSave: (fees: Fees) => {
        // Calculate balance due
        fees.balanceDue = Number(fees.totalFees) - Number(fees.paidAmount);
      },
    },
  }
);

export default Fees;
