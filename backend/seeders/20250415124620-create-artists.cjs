'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('artists', [
      {
        user_id: 2, // curator Louvre
        artist_name: 'Claude Monet',
        birth_year: 1840,
        death_year: 1926,
        nationality: 'French',
        biography: 'Founder of French Impressionist painting.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Claude_Monet_1899_Nadar_crop.jpg/250px-Claude_Monet_1899_Nadar_crop.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Paul Cézanne',
        birth_year: 1839,
        death_year: 1906,
        nationality: 'French',
        biography: 'Post-Impressionist whose work laid foundations for modern art.',
        artistPic_url: 'https://www.paulcezanne.org/assets/img/paul-cezanne-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3, // curator MET
        artist_name: 'Jackson Pollock',
        birth_year: 1912,
        death_year: 1956,
        nationality: 'American',
        biography: 'Known for abstract expressionism and drip painting.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Jackson_Pollock%27s_passport_%28cropped%29.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        artist_name: 'Georgia O’Keeffe',
        birth_year: 1887,
        death_year: 1986,
        nationality: 'American',
        biography: 'Mother of American modernism.',
        artistPic_url: 'https://www.georgiaokeeffe.net/assets/img/georgia-okeeffe.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4, // curator Rijks
        artist_name: 'Rembrandt van Rijn',
        birth_year: 1606,
        death_year: 1669,
        nationality: 'Dutch',
        biography: 'Master of light and shadow, known for self-portraits and The Night Watch.',
        artistPic_url: 'https://i0.wp.com/ipaprkc.org/wp-content/uploads/2022/12/sotona-746x420-1.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        artist_name: 'Vincent van Gogh',
        birth_year: 1853,
        death_year: 1890,
        nationality: 'Dutch',
        biography: 'Post-impressionist known for emotional honesty and bold color.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg/250px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('artists', null, {});
  }
};

