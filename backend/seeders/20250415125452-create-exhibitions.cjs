'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('exhibitions', [
      {
        user_id: 2, // Curator Louvre
        museum_id: 1,
        exhibition_name: 'Impressionist Visions',
        start_date: new Date('2024-10-01'),
        end_date: new Date('2024-12-31'),
        exhibition_description: 'A stunning journey through the masterpieces of Monet and Cézanne.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3, // Curator MET
        museum_id: 2,
        exhibition_name: 'Abstract Expressionism: Chaos & Beauty',
        start_date: new Date('2024-02-01'),
        end_date: new Date('2024-03-15'),
        exhibition_description: 'Pollock and O’Keeffe reimagined with modern installations.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4, // Curator Rijksmuseum
        museum_id: 4,
        exhibition_name: 'Dutch Golden Age',
        start_date: new Date('2024-04-01'),
        end_date: new Date('2024-06-01'),
        exhibition_description: 'Rembrandt and Van Gogh in dialogue across centuries.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('exhibitions', null, {});
  }
};

