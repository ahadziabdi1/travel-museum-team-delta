'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('favorites', [
      // Visitor 1 - voli prva tri
      {
        user_id: 5,
        painting_id: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        painting_id: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        painting_id: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Visitor 2 - voli zadnja tri
      {
        user_id: 6,
        painting_id: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        painting_id: 5,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        painting_id: 6,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('favorites', null, {});
  }
};

