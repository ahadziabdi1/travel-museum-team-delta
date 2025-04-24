'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('reviews', [
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 5,
        comment: 'Absolutely breathtaking. The Monet pieces were displayed beautifully.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 1,
        comment: '',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 4,
        comment: 'Wonderful curation and ambiance. I especially enjoyed the lighting design.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 2,
        comment: '',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 5,
        comment: 'An inspiring experience. A must-see for any art enthusiast.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 2,
        comment: '',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 3,
        comment: '',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 4,
        comment: '',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        exhibition_id: 1,
        rating: 3,
        comment: 'Interesting works, but the exhibition layout could be improved.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        exhibition_id: 1,
        rating: 4,
        comment: 'Great variety of pieces and historical context. Audio guide was helpful.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 6,
        exhibition_id: 1,
        rating: 5,
        comment: 'Brilliantly executed. The thematic flow made the visit memorable.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 2,
        comment: 'Expected more interactivity. Beautiful art, but felt a bit static.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 4,
        comment: 'Very informative and engaging. I loved the multimedia sections.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 5,
        comment: 'One of the best exhibitions I’ve attended. Visually and emotionally powerful.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        exhibition_id: 1,
        rating: 3,
        comment: 'Good selection of works, though I wish there had been more modern pieces.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('reviews', null, {});
  }
};

