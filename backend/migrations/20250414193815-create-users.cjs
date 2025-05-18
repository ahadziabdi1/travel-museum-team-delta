'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      user_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      name: Sequelize.STRING,
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      role: {
        type: Sequelize.ENUM('admin', 'curator', 'visitor'),
        defaultValue: 'visitor'
      },
      pass_hash: {
        type: Sequelize.STRING,
        allowNull: false
      },
      pass_salt: {
        type: Sequelize.STRING,
        allowNull: false
      },
      profilePic_url: Sequelize.TEXT,
      museum_id: Sequelize.INTEGER,
      is_verified: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      is_blocked: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      activity: Sequelize.DATE,
      failed_attempts: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      verificationToken: { 
        type: Sequelize.STRING, 
        allowNull: true 
      },
      verificationTokenExpiry: { 
        type: Sequelize.DATE, 
        allowNull: true 
      },
      passwordResetCode: { 
        type: Sequelize.STRING, 
        allowNull: true 
      },
      passwordResetCodeExpiry: {
        type: Sequelize.DATE, 
        allowNull: true 
      },
      googleId: { 
        type: Sequelize.STRING, 
        allowNull: true 
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};
