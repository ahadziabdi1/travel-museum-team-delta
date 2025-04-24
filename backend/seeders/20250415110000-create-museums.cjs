'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('museums', [
      {
        museum_name: 'The Louvre',
        museum_location: 'Paris, France',
        website: 'https://www.louvre.fr',
        contact: '+33 1 40 20 50 50',
        museum_description: 'World\'s largest art museum and historic monument in Paris.',
        latitude: 48.8606,
        longitude: 2.3376,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://media.cnn.com/api/v1/images/stellar/prod/171117113620-zaha-hadid-book-homepage-tease.jpg?q=w_1600,h_900,x_0,y_0,c_fill'
      },
      {
        museum_name: 'The Metropolitan Museum of Art',
        museum_location: 'New York, USA',
        website: 'https://www.metmuseum.org',
        contact: '+1 212-535-7710',
        museum_description: 'One of the world\'s largest and finest art museums.',
        latitude: 40.7794,
        longitude: -73.9632,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://static.dezeen.com/uploads/2016/04/zaha-hadid-key-architecture-projects-photography-hufton-crow_dezeen_1568_12a.jpg'
      },
      {
        museum_name: 'The British Museum',
        museum_location: 'London, UK',
        website: 'https://www.britishmuseum.org',
        contact: '+44 20 7323 8299',
        museum_description: 'Dedicated to human history, art, and culture.',
        latitude: 51.5194,
        longitude: -0.1270,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://res.cloudinary.com/simpleview/image/upload/v1685554963/clients/milwaukee/VM_MilwaukeeArtMuseum_Exterior_264401e6-438f-4fae-b244-62c31e826ac3.jpg'
      },
      {
        museum_name: 'Rijksmuseum',
        museum_location: 'Amsterdam, Netherlands',
        website: 'https://www.rijksmuseum.nl',
        contact: '+31 20 674 7000',
        museum_description: 'Dutch national museum dedicated to arts and history.',
        latitude: 52.3599,
        longitude: 4.8852,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://www.daummuseum.org/wp-content/uploads/2014/10/daum-outside-slider.jpg'
      },
      {
        museum_name: 'Uffizi Gallery',
        museum_location: 'Florence, Italy',
        website: 'https://www.uffizi.it',
        contact: '+39 055 238 8651',
        museum_description: 'One of the most famous Italian museums, especially for Renaissance art.',
        latitude: 43.7687,
        longitude: 11.2559,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://hga.com/wp-content/uploads/2020/06/Tennessee-State-Museum-exterior-01.jpg'
      },
      {
        museum_name: 'Modern Art Gallery',
        museum_location: 'New York, USA',
        website: 'https://modernart.example.com',
        contact: '+1 212-000-1111',
        museum_description: 'A museum of modern and contemporary art.',
        latitude: 40.7614,
        longitude: -73.9776,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://media.cntraveler.com/photos/5c421f204b27de229775c27d/16:9/w_2560,c_limit/GettyImages-511081519.jpg'
      },
      {
        museum_name: 'History House',
        museum_location: 'London, UK',
        website: 'https://historyhouse.example.com',
        contact: '+44 20 1111 2222',
        museum_description: 'Explore the deep roots of history.',
        latitude: 51.5074,
        longitude: -0.1278,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://amsterdamcanalcruises.nl/wp-content/uploads/2021/01/Rijksmuseum3_1330x454.jpg'
      },
      {
        museum_name: 'Science Sphere',
        museum_location: 'Berlin, Germany',
        website: 'https://sciencesphere.example.com',
        contact: '+49 30 123456',
        museum_description: 'Hands-on science and tech exhibits.',
        latitude: 52.5200,
        longitude: 13.4050,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://media.timeout.com/images/106197993/750/422/image.jpg'
      },
      {
        museum_name: 'Cultural Treasures',
        museum_location: 'Tokyo, Japan',
        website: 'https://culturaltreasures.example.com',
        contact: '+81 3-1234-5678',
        museum_description: 'Cultural exhibitions from around the world.',
        latitude: 35.6895,
        longitude: 139.6917,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://cdn.sanity.io/images/cctd4ker/production/c47d68fbeb2ac1df1c97065fc4c9576314114ac2-2100x1150.jpg?rect=539,36,1011,1074&w=3840&q=75&fit=clip&auto=format'
      },
      {
        museum_name: 'Innovation Vault',
        museum_location: 'San Francisco, USA',
        website: 'https://innovationvault.example.com',
        contact: '+1 415-123-4567',
        museum_description: 'A look into innovation and creativity.',
        latitude: 37.7749,
        longitude: -122.4194,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://cdn.craft.cloud/101e4579-0e19-46b6-95c6-7eb27e4afc41/assets/uploads/pois/louvre-102840_640.webp?width=1600&height=800&quality=90&fit=contain&s=AJWm7WozJKy0v6V7l17ISlfSTyhoyNeF0wzJmcaAO04'
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('museums', null, {});
  }
};
