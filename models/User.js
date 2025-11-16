import { INTEGER, STRING } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define('users', {
  id: {
    type: INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: STRING,
    allowNull: false,
    unique: true,
  },
  email: {
    type: STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: STRING,
    allowNull: false,
  },
}, {
  timestamps: true,
});

export default User;
