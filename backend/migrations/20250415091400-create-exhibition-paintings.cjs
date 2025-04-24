'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('exhibition_paintings', {
      exhibition_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      painting_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('exhibition_paintings');
  }
};
