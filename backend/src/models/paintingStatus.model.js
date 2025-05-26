import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const PaintingStatus = sequelize.define('PaintingStatus', {
  painting_status_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  painting_id: DataTypes.INTEGER,
  status: DataTypes.ENUM('good', 'damaged', 'missing', 'other'),
  location: DataTypes.STRING,
  is_damaged: DataTypes.BOOLEAN,
  in_exhibition: DataTypes.BOOLEAN,
  description: { type: DataTypes.TEXT, allowNull: false },
  damagedPic_url: { type: DataTypes.TEXT, allowNull: false },
  created_by: { type: DataTypes.INTEGER, allowNull: false }
}, {
  tableName: 'painting_status',
});

PaintingStatus.associate = (models) => {
  PaintingStatus.belongsTo(models.Painting, {
    foreignKey: 'painting_id',
    as: 'painting'
  });

  PaintingStatus.belongsTo(models.User, {
    foreignKey: 'created_by',
    as: 'createdByUser'
  });
};

export default PaintingStatus;
