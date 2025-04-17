import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Museum = sequelize.define('Museum', {
    museum_id: { type: DataTypes.INTEGER, primaryKey: true,autoIncrement: true},
    museum_name: { type: DataTypes.STRING, allowNull: false},
    museum_location: { type: DataTypes.STRING, allowNull: true},
    website: { type: DataTypes.STRING, allowNull: true },
    contact: { type: DataTypes.STRING,allowNull: true},
    museum_description: { type: DataTypes.TEXT, allowNull: true },
    latitude: {type: DataTypes.DECIMAL, allowNull: true },
    longitude: {  type: DataTypes.DECIMAL,allowNull: true},
    museumPic_url: { type: DataTypes.TEXT, allowNull: true },
}, {
    tableName: 'museums',
});

Museum.associate = (models) => {
    Museum.hasMany(models.User, {
        foreignKey: 'museum_id',
        as: 'curators',
        onDelete: 'SET NULL'
    });

    Museum.hasMany(models.Exhibition, {
        foreignKey: 'museum_id',
        as: 'exhibitions',
        onDelete: 'CASCADE'
    });
};

export default Museum;
