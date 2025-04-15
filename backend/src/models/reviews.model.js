import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Review = sequelize.define('Review', {
    review_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: DataTypes.INTEGER,
    exhibition_id: DataTypes.INTEGER,
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    },
    comment: DataTypes.TEXT,
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'reviews',
});

Review.associate = (models) => {
    Review.belongsTo(models.User, { foreignKey: 'user_id', as: 'author' });
    Review.belongsTo(models.Exhibition, { foreignKey: 'exhibition_id', as: 'exhibition' });
  };
  

export default Review;
