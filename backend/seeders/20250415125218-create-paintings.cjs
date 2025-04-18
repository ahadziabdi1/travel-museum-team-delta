'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('paintings', [
      {
        artist_id: 1,
        user_id: 2,
        painting_title: 'Water Lilies',
        year: 1906,
        medium: 'Oil on canvas',
        dimensions: '200 × 180 cm',
        painting_location: 'Louvre, Paris',
        painting_description: 'One of Monets iconic series capturing light on water.',
        paintingPic_url: 'https://medias.artmajeur.com/standard/12146447_ana1.jpg?v=1739339055',
        favorite: false,
        style: 'Impressionism',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Portrait'
      },
      {
        artist_id: 2,
        user_id: 2,
        painting_title: 'Mont Sainte-Victoire',
        year: 1895,
        medium: 'Oil on canvas',
        dimensions: '73 × 91 cm',
        painting_location: 'Louvre, Paris',
        painting_description: 'A favorite subject of Cézanne showing geometric structure.',
        paintingPic_url: 'https://cdn.pixabay.com/photo/2024/05/18/15/41/teeth-8770514_1280.jpg',
        favorite: false,
        style: 'Post-Impressionism',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Portrait'
      },
      {
        artist_id: 3,
        user_id: 3,
        painting_title: 'No. 5, 1948',
        year: 1948,
        medium: 'Oil on fiberboard',
        dimensions: '243.8 × 121.9 cm',
        painting_location: 'MET, New York',
        painting_description: 'Chaotic and energetic drip painting by Pollock.',
        paintingPic_url: 'https://www.worldhistory.org/uploads/images/12907.jpg',
        favorite: false,
        style: 'Abstract Expressionism',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Abstract'
      },
      {
        artist_id: 4,
        user_id: 3,
        painting_title: 'Red Canna',
        year: 1924,
        medium: 'Oil on canvas',
        dimensions: '76.2 × 101.6 cm',
        painting_location: 'MET, New York',
        painting_description: 'Abstract flower painted in vibrant red hues.',
        paintingPic_url: 'https://i.pinimg.com/736x/a6/ff/21/a6ff21899518ebf1dc3d9a69f0c1fea1.jpg',
        favorite: false,
        style: 'Abstract',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Abstract'
      },
      {
        artist_id: 5,
        user_id: 4,
        painting_title: 'The Night Watch',
        year: 1642,
        medium: 'Oil on canvas',
        dimensions: '363 × 437 cm',
        painting_location: 'Rijksmuseum, Amsterdam',
        painting_description: 'Famous for dramatic use of light and motion.',
        paintingPic_url: 'https://images.saatchiart.com/saatchi/1773853/art/8535317/7599206-DDDBOPZR-32.jpg',
        favorite: false,
        style: 'Baroque',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Realism'
      },
      {
        artist_id: 6,
        user_id: 4,
        painting_title: 'Starry Night',
        year: 1889,
        medium: 'Oil on canvas',
        dimensions: '73.7 × 92.1 cm',
        painting_location: 'Rijksmuseum, Amsterdam',
        painting_description: 'One of Van Goghs most recognized masterpieces.',
        paintingPic_url: 'https://images.saatchiart.com/saatchi/241412/art/2515585/1585550-HSC00001-7.jpg',
        favorite: false,
        style: 'Baroque',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Realism'
      },
      {
        artist_id: 6,
        user_id: 4,
        painting_title: 'Starry Night',
        year: 1889,
        medium: 'Oil on canvas',
        dimensions: '73.7 × 92.1 cm',
        painting_location: 'Rijksmuseum, Amsterdam',
        painting_description: 'One of Van Goghs most recognized masterpieces.',
        paintingPic_url: 'https://images.saatchiart.com/saatchi/241412/art/2515585/1585550-HSC00001-7.jpg',
        favorite: false,
        style: 'Post-Impressionism',
        createdAt: new Date(),
        updatedAt: new Date(),
        style: 'Abstract'
      }
    ]);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('paintings', null, {});
  }
};
