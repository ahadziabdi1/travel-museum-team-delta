import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Artist = sequelize.define('Artist', {
    artist_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    artist_name: DataTypes.STRING,
    birth_year: DataTypes.INTEGER,
    death_year: DataTypes.INTEGER,
    nationality: DataTypes.STRING,
    biography: DataTypes.TEXT,
    artistPic_url: DataTypes.TEXT
}, {
    tableName: 'artists',
});

Artist.associate = (models) => {
    Artist.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'creator',
        onDelete: 'CASCADE'
    });

    Artist.hasMany(models.Painting, {
        foreignKey: 'artist_id',
        as: 'paintings', 
        onDelete: 'CASCADE'
    });
};


export default Artist;
