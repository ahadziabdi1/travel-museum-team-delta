import { DataTypes } from 'sequelize';
import bcrypt from 'bcryptjs';
import sequelize from '../config/sequelize.js';

const User = sequelize.define('User', {
    user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'curator', 'visitor'), defaultValue: 'visitor' },
    password: {
        type: DataTypes.VIRTUAL,
        set(value) {
            this.setDataValue('password', value);

            const salt = bcrypt.genSaltSync(10);
            this.setDataValue('pass_salt', salt);
            this.setDataValue('pass_hash', bcrypt.hashSync(value, salt));
        }
    },
    pass_hash: { type: DataTypes.STRING, allowNull: false },
    pass_salt: {type: DataTypes.STRING, allowNull: false
    },
    profilePic_url: { type: DataTypes.TEXT, allowNull: true },
    museum_id: { type: DataTypes.INTEGER, allowNull: true },
    is_verified: { type: DataTypes.BOOLEAN, defaultValue: false },
    is_blocked: { type: DataTypes.BOOLEAN, defaultValue: false },
    activity: DataTypes.DATE,
    failed_attempts: { type: DataTypes.INTEGER, defaultValue: 0 },
    verificationToken: { type: DataTypes.STRING, allowNull: true },
    verificationTokenExpiry: { type: DataTypes.DATE, allowNull: true },
    passwordResetCode: { type: DataTypes.STRING, allowNull: true, },
    passwordResetCodeExpiry: { type: DataTypes.DATE, allowNull: true, },
    googleId: { type: DataTypes.STRING, allowNull: true },
      
},
    {
        tableName: 'users',
        hooks: {
            beforeCreate: async (user) => {
                const salt = await bcrypt.genSalt(10);
                user.pass_salt = salt;
                user.pass_hash = await bcrypt.hash(user.password, salt);
            },
            beforeUpdate: async (user) => {
                if (user.changed('password')) {
                    const salt = await bcrypt.genSalt(10);
                    user.pass_salt = salt;
                    user.pass_hash = await bcrypt.hash(user.password, salt);
                }
            }
        }
    });

User.associate = (models) => {
    User.hasMany(models.Notification, {
        foreignKey: 'sender_id',
        as: 'sentNotifications'
    });

    User.hasMany(models.Notification, {
        foreignKey: 'receiver_id',
        as: 'receivedNotifications'
    });

    User.hasMany(models.Artist, {
        foreignKey: 'user_id',
        as: 'createdArtists'
    });

    User.belongsTo(models.Museum, {
        foreignKey: 'museum_id',
        as: 'museum',
        onDelete: 'SET NULL'
    });

    User.hasMany(models.Painting, {
        foreignKey: 'user_id',
        as: 'createdPaintings'
    });

    User.hasMany(models.Exhibition, {
        foreignKey: 'user_id',
        as: 'createdExhibitions'
    });

    User.hasMany(models.Review, {
        foreignKey: 'user_id',
        as: 'reviews'
    });

    User.hasMany(models.Favorite, {
        foreignKey: 'user_id',
        as: 'favorites'
    });
};

export default User;
