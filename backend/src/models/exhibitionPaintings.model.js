import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const ExhibitionPainting = sequelize.define('ExhibitionPainting', {
    exhibition_id: DataTypes.INTEGER,
    painting_id: DataTypes.INTEGER
  }, {
    tableName: 'exhibition_paintings',
    timestamps: false
  });
  
  ExhibitionPainting.associate = (models) => {
    ExhibitionPainting.belongsTo(models.Exhibition, { foreignKey: 'exhibition_id' });
    ExhibitionPainting.belongsTo(models.Painting, { foreignKey: 'painting_id' });
  };

  export default ExhibitionPainting;