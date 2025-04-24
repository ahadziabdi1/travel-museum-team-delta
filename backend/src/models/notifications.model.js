import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Notification = sequelize.define('Notification', {
  notification_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  sender_id: { type: DataTypes.INTEGER, allowNull: false },
  receiver_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.TEXT, allowNull: false },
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
