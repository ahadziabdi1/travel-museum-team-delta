import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Painting = sequelize.define('Painting', {
  painting_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  artist_id: DataTypes.INTEGER,
  painting_title: DataTypes.STRING,
  year: DataTypes.INTEGER,
  medium: DataTypes.STRING,
  dimensions: DataTypes.STRING,
  painting_location: { type: DataTypes.STRING, allowNull: true },
  paintingPic_url: DataTypes.TEXT,
  painting_description: DataTypes.TEXT,
  favorite: DataTypes.BOOLEAN,
  user_id: DataTypes.INTEGER,
  style: DataTypes.STRING,
}, {
  tableName: 'paintings',
});

Painting.associate = (models) => {
  Painting.belongsTo(models.User, {
    foreignKey: 'user_id',
    targetKey: 'user_id',          
    as: 'createdBy'
  });
  
  Painting.belongsTo(models.Artist, { foreignKey: 'artist_id', as: 'artist' });

  Painting.belongsToMany(models.Museum, {
    through: 'Painting_Museum',
    foreignKey: 'painting_id',
    otherKey: 'museum_id'
  });

  Painting.belongsToMany(models.Exhibition, {
    through: 'ExhibitionPainting',
    foreignKey: 'painting_id',
    otherKey: 'exhibition_id',
    as: 'exhibitions'
  });

  Painting.belongsToMany(models.User, {
    through: 'Favorite',
    foreignKey: 'painting_id',
    otherKey: 'user_id',
    as: 'favoritedBy'
  });

  Painting.hasMany(models.ExhibitionPainting, {
    foreignKey: 'painting_id'
  });

  Painting.hasMany(models.PaintingStatus, {
    foreignKey: 'painting_id',
    as: 'statuses',
  });
};
export default Painting;  
