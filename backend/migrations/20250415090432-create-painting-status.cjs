'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('painting_status', {
      painting_status_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      painting_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('good', 'damaged', 'missing', 'other'),
        allowNull: false
      },
      location: {
        type: Sequelize.STRING,
        allowNull: true
      },
      is_damaged: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      in_exhibition: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      damagedPic_url: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      created_by: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users', 
          key: 'user_id'
        }
      }

    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('painting_status');
  }
};
