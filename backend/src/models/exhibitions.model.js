import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Exhibition = sequelize.define('Exhibition', {
    exhibition_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: DataTypes.INTEGER,
    exhibition_name: DataTypes.STRING,
    start_date: DataTypes.DATE,
    end_date: DataTypes.DATE,
    museum_id: DataTypes.INTEGER,
    exhibition_description: DataTypes.TEXT,
    is_published: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: 'exhibitions',
});


Exhibition.associate = (models) => {
    Exhibition.belongsTo(models.User, { foreignKey: 'user_id', as: 'creator' });
    Exhibition.belongsTo(models.Museum, { foreignKey: 'museum_id', as: 'museum' });

    Exhibition.belongsToMany(models.Painting, {
        through: 'ExhibitionPainting',
        foreignKey: 'exhibition_id',
        otherKey: 'painting_id',
        as: 'paintings'
    });

    Exhibition.hasMany(models.Review, { foreignKey: 'exhibition_id', as: 'reviews' });
};
export default Exhibition;  
