'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('painting_status', [
      {
        painting_id: 1,
        status: 'good',
        location: 'Main Gallery',
        is_damaged: false,
        in_exhibition: true,
        description: 'Initial status',
        damagedPic_url: '',
        created_by: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        painting_id: 1,
        status: 'damaged',
        location: 'Storage Room',
        is_damaged: true,
        in_exhibition: false,
        description: 'Corner scratched',
        damagedPic_url: '',
        created_by: 1, 
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        painting_id: 1,
        status: 'good',
        location: 'Storage Room',
        is_damaged: true,
        in_exhibition: false,
        description: 'Corner scratched',
        damagedPic_url: '',
        created_by: 1, 
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        painting_id: 1,
        status: 'damaged',
        location: 'Storage Room',
        is_damaged: true,
        in_exhibition: false,
        description: 'Corner scratched',
        damagedPic_url: '',
        created_by: 2, 
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('painting_status', null, {});
  }
};
