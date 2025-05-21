'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('notifications', [
      {
        sender_id: 1,
        receiver_id: 1,
        name: 'Curator Example',
        email: 'curator@example.com',
        title: 'Welcome to the Platform',
        message: 'Hello Curator! Your account has been created and activated.',
        read: true,
        replied: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        sender_id: 2,
        receiver_id: 1,
        name: 'Visitor Example',
        email: 'visitor1@example.com',
        title: 'New Exhibition at the Louvre',
        message: 'Join us this week at the Louvre for a Monet retrospective!',
        read: false,
        replied: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        sender_id: 3,
        receiver_id: 1,
        name: 'Curator Example',
        email: 'curator@example.com',
        title: 'Invitation to Private Tour',
        message: 'You have been selected for a special MET tour this weekend.',
        read: false,
        replied: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        sender_id: 5,
        receiver_id: 1,
        name: 'Visitor Example',
        email: 'visitor1@example.com',
        title: 'Inquiry about Monet Exhibit',
        message: 'Will there be original pieces from private collections?',
        read: true,
        replied: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        sender_id: 6,
        receiver_id: 1,
        name: 'Visitor Example',
        email: 'visitor2@example.com',
        title: 'Account Help Needed',
        message: 'I can’t reset my password. Can you help?',
        read: false,
        replied: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('notifications', null, {});
  }
};