'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('reviews', [
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 5,
        comment: 'Predivna izložba! Monetove slike su mi bile posebno fascinantne.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 2,
        rating: 4,
        comment: 'Dobra organizacija, ali bilo je previše ljudi za moj ukus.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        exhibition_id: 2,
        rating: 3,
        comment: 'Volim O’Keeffe, ali prezentacija nije bila dovoljno moderna.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        exhibition_id: 3,
        rating: 5,
        comment: 'Rembrandt i Van Gogh? Savršeno! Definitivno bih došao opet.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('reviews', null, {});
  }
};

