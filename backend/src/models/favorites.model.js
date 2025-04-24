import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Favorite = sequelize.define('Favorite', {
  user_id: DataTypes.INTEGER,
  painting_id: DataTypes.INTEGER
}, {
  tableName: 'favorites',
});

Favorite.associate = (models) => {
  Favorite.belongsTo(models.User, { foreignKey: 'user_id' });
  Favorite.belongsTo(models.Painting, { foreignKey: 'painting_id' });
};

export default Favorite;
