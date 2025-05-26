'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const salt1 = await bcrypt.genSalt(10);
    const hash1 = await bcrypt.hash('password123', salt1);

    const salt2 = await bcrypt.genSalt(10);
    const hash2 = await bcrypt.hash('password123', salt2);

    const salt3 = await bcrypt.genSalt(10);
    const hash3 = await bcrypt.hash('password123', salt3);

    const salt4 = await bcrypt.genSalt(10);
    const hash4 = await bcrypt.hash('password123', salt4);

    const salt5 = await bcrypt.genSalt(10);
    const hash5 = await bcrypt.hash('password123', salt5);

    const salt6 = await bcrypt.genSalt(10);
    const hash6 = await bcrypt.hash('password123', salt6);

    const salt7 = await bcrypt.genSalt(10);
    const hash7 = await bcrypt.hash('password123', salt7);

    const salt8 = await bcrypt.genSalt(10);
    const hash8 = await bcrypt.hash('password123', salt8);

    const salt9 = await bcrypt.genSalt(10);
    const hash9 = await bcrypt.hash('password123', salt9);

    const salt10 = await bcrypt.genSalt(10);
    const hash10 = await bcrypt.hash('password123', salt10);

    const salt11 = await bcrypt.genSalt(10);
    const hash11 = await bcrypt.hash('password123', salt11);

    await queryInterface.bulkInsert('users', [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin',
        pass_salt: salt1,
        pass_hash: hash1,
        profilePic_url: 'https://t4.ftcdn.net/jpg/03/83/25/83/360_F_383258331_D8imaEMl8Q3lf7EKU2Pi78Cn0R7KkW9o.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null

      },
      {
        name: 'Curator Louvre',
        email: 'curator1@example.com',
        role: 'curator',
        pass_salt: salt2,
        pass_hash: hash2,
        profilePic_url: 'https://t3.ftcdn.net/jpg/02/43/12/34/360_F_243123463_zTooub557xEWABDLk0jJklDyLSGl2jrr.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Curator MET',
        email: 'curator2@example.com',
        role: 'curator',
        pass_salt: salt3,
        pass_hash: hash3,
        profilePic_url: 'https://img.freepik.com/free-psd/expressive-woman-gesturing_23-2150198673.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Curator Rijks',
        email: 'curator3@example.com',
        role: 'curator',
        pass_salt: salt4,
        pass_hash: hash4,
        profilePic_url: 'https://img.freepik.com/free-photo/happy-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 1',
        email: 'visitor1@example.com',
        role: 'visitor',
        pass_salt: salt5,
        pass_hash: hash5,
        profilePic_url: 'https://img.freepik.com/free-photo/happy-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 2',
        email: 'visitor2@example.com',
        role: 'visitor',
        pass_salt: salt6,
        pass_hash: hash6,
        profilePic_url: 'https://img.freepik.com/free-photo/happy-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 3',
        email: 'visitor3@example.com',
        role: 'visitor',
        pass_salt: salt6,
        pass_hash: hash6,
        profilePic_url: 'https://img.freepik.com/free-photo/happy-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 6',
        email: 'visitor6@example.com',
        role: 'visitor',
        pass_salt: salt7,
        pass_hash: hash7,
        profilePic_url: 'https://img.freepik.com/free-photo/happy-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 7',
        email: 'visitor7@example.com',
        role: 'visitor',
        pass_salt: salt8,
        pass_hash: hash8,
        profilePic_url: 'https://img.freepik.com/free-photo/young-woman-smiling-standing-isolated-white_171337-18385.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 8',
        email: 'visitor8@example.com',
        role: 'visitor',
        pass_salt: salt9,
        pass_hash: hash9,
        profilePic_url: 'https://img.freepik.com/free-photo/smiling-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 9',
        email: 'visitor9@example.com',
        role: 'visitor',
        pass_salt: salt10,
        pass_hash: hash10,
        profilePic_url: 'https://img.freepik.com/free-photo/friendly-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      },
      {
        name: 'Visitor 10',
        email: 'visitor10@example.com',
        role: 'visitor',
        pass_salt: salt11,
        pass_hash: hash11,
        profilePic_url: 'https://img.freepik.com/free-photo/smiling-young-woman-standing-isolated-white-wall_171337-18037.jpg',
        is_verified: true,
        is_blocked: false,
        museum_id: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        verificationToken: null,
        verificationTokenExpiry: null,
        passwordResetCode: null,
        passwordResetCodeExpiry: null,
        googleId: null
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
