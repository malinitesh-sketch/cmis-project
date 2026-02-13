import { Sequelize } from 'sequelize';
import logger from '../utils/logger';

const databaseUrl = process.env.DATABASE_URL || 'sqlite://./college_management.db';

export const sequelize = new Sequelize(databaseUrl, {
  logging: (msg) => logger.debug(msg),
  dialect: 'sqlite',
  storage: databaseUrl === 'sqlite://./college_management.db' ? './college_management.db' : undefined,
  define: {
    timestamps: true,
    underscored: true,
  },
});

// Test connection on startup
sequelize.beforeConnect(async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection authenticated');
  } catch (error) {
    logger.error('Database connection failed:', error);
  }
});

export default sequelize;
