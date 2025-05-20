import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Notification = sequelize.define('Notification', {
  id: { 
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'notification_id', 
  },
  sender_id: { type: DataTypes.INTEGER, allowNull: true },
  receiver_id: { type: DataTypes.INTEGER, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  title: { type: DataTypes.TEXT, allowNull: true },
  message: { type: DataTypes.TEXT, allowNull: false },
  read: { type: DataTypes.BOOLEAN, defaultValue: false },
  reply: { type: DataTypes.TEXT, allowNull: true },
  replied: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'notifications',
});

Notification.associate = (models) => {
  Notification.belongsTo(models.User, {
    foreignKey: 'sender_id',
    as: 'sender',
    onDelete: 'CASCADE'
  });

  Notification.belongsTo(models.User, {
    foreignKey: 'receiver_id',
    as: 'receiver',
    onDelete: 'CASCADE'
  });
};

export default Notification;
