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
        painting_id: 4
      },
      {
        exhibition_id: 1,
        painting_id: 5
      },
      {
        exhibition_id: 1,
        painting_id: 21
      },
      {
        exhibition_id: 1,
        painting_id: 22
      },
      {
        exhibition_id: 1,
        painting_id: 23
      },
      {
        exhibition_id: 1,
        painting_id: 24
      },
      {
        exhibition_id: 1,
        painting_id: 25
      },
      {
        exhibition_id: 1,
        painting_id: 26
      },
      {
        exhibition_id: 1,
        painting_id: 28
      },
      {
        exhibition_id: 1,
        painting_id: 29
      },
      {
        exhibition_id: 1,
        painting_id: 30
      },
      {
        exhibition_id: 1,
        painting_id: 31
      },
      {
        exhibition_id: 1,
        painting_id: 32
      },
      {
        exhibition_id: 1,
        painting_id: 33
      },
      {
        exhibition_id: 1,
        painting_id: 34
      },
      {
        exhibition_id: 2,
        painting_id: 6
      },
      {
        exhibition_id: 2,
        painting_id: 7
      },
      {
        exhibition_id: 2,
        painting_id: 8
      },
      {
        exhibition_id: 2,
        painting_id: 9
      },
      {
        exhibition_id: 2,
        painting_id: 10
      },
      {
        exhibition_id: 3,
        painting_id: 11
      },
      {
        exhibition_id: 3,
        painting_id: 12
      },
      {
        exhibition_id: 3,
        painting_id: 13
      },
      {
        exhibition_id: 3,
        painting_id: 14
      },
      {
        exhibition_id: 3,
        painting_id: 15
      },
      {
        exhibition_id: 4,
        painting_id: 16
      },
      {
        exhibition_id: 4,
        painting_id: 17
      },
      {
        exhibition_id: 4,
        painting_id: 18
      },
      {
        exhibition_id: 4,
        painting_id: 19
      },
      {
        exhibition_id: 4,
        painting_id: 20
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('exhibition_paintings', null, {});
  }
};

