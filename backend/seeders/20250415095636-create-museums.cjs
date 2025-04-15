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
        museumPic_url: 'https://cdn.craft.cloud/101e4579-0e19-46b6-95c6-7eb27e4afc41/assets/uploads/pois/louvre-102840_640.webp?width=1600&height=800&quality=90&fit=contain&s=AJWm7WozJKy0v6V7l17ISlfSTyhoyNeF0wzJmcaAO04'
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
        museumPic_url: 'https://cdn.sanity.io/images/cctd4ker/production/c47d68fbeb2ac1df1c97065fc4c9576314114ac2-2100x1150.jpg?rect=539,36,1011,1074&w=3840&q=75&fit=clip&auto=format'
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
        museumPic_url: 'https://media.timeout.com/images/106197993/750/422/image.jpg'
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
        museumPic_url: 'https://amsterdamcanalcruises.nl/wp-content/uploads/2021/01/Rijksmuseum3_1330x454.jpg'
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
        museumPic_url: 'https://media.cntraveler.com/photos/5c421f204b27de229775c27d/16:9/w_2560,c_limit/GettyImages-511081519.jpg'
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('museums', null, {});
  }
};
