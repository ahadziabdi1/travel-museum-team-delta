'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('exhibition_paintings', [
      {
        exhibition_id: 1,
        painting_id: 1
      },
      {
        exhibition_id: 1,
        painting_id: 2
      },
      {
        exhibition_id: 1,
        painting_id: 3
      },
      {
        exhibition_id: 1,
        painting_id: 5
      },
      {
        exhibition_id: 1,
        painting_id: 6
      },
      {
        exhibition_id: 1,
        painting_id: 7
      },
      {
        exhibition_id: 2,
        painting_id: 3
      },
      {
        exhibition_id: 2,
        painting_id: 4
      },
      {
        exhibition_id: 3,
        painting_id: 2
      },
      {
        exhibition_id: 3,
        painting_id: 5
      },
      {
        exhibition_id: 3,
        painting_id: 6
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('exhibition_paintings', null, {});
  }
};

