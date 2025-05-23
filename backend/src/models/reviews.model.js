import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Review = sequelize.define('Review', {
    review_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    exhibition_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    },
    comment: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'created_at'
    }
}, {
    tableName: 'reviews',
    timestamps: false
});

Review.associate = (models) => {
    Review.belongsTo(models.User, { foreignKey: 'user_id', as: 'author' });
    Review.belongsTo(models.Exhibition, { foreignKey: 'exhibition_id', as: 'exhibition' });
};

export default Review;
