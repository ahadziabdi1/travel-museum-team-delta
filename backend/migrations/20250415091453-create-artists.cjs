'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('artists', {
      artist_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      artist_name: {
        type: Sequelize.STRING,
        allowNull: true
      },
      birth_year: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      death_year: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      nationality: {
        type: Sequelize.STRING,
        allowNull: true
      },
      biography: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      artistPic_url: {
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
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('artists');
  }
};
