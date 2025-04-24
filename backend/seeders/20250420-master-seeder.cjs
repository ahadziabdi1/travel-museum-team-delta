'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await require('./20250415110000-create-museums.cjs').up(queryInterface, Sequelize);
    await require('./20250415110107-create-users.cjs').up(queryInterface, Sequelize);
    await require('./20250415124620-create-artists.cjs').up(queryInterface, Sequelize);
    await require('./20250415125218-create-paintings.cjs').up(queryInterface, Sequelize);
    await require('./20250415125312-create-paintings-status.cjs').up(queryInterface, Sequelize);
    await require('./20250415125408-create-favorites.cjs').up(queryInterface, Sequelize);
    await require('./20250415125452-create-exhibitions.cjs').up(queryInterface, Sequelize);
    await require('./20250415125533-create-exhibitions-paintings.cjs').up(queryInterface, Sequelize);
    await require('./20250415125628-create-reviews.cjs').up(queryInterface, Sequelize);
    await require('./20250415110847-create-notifications.cjs').up(queryInterface, Sequelize);
  },

  async down(queryInterface, Sequelize) {
    await require('./20250415110847-create-notifications.cjs').down(queryInterface, Sequelize);
    await require('./20250415125628-create-reviews.cjs').down(queryInterface, Sequelize);
    await require('./20250415125533-create-exhibitions-paintings.cjs').down(queryInterface, Sequelize);
    await require('./20250415125452-create-exhibitions.cjs').down(queryInterface, Sequelize);
    await require('./20250415125408-create-favorites.cjs').down(queryInterface, Sequelize);
    await require('./20250415125312-create-paintings-status.cjs').down(queryInterface, Sequelize);
    await require('./20250415125218-create-paintings.cjs').down(queryInterface, Sequelize);
    await require('./20250415124620-create-artists.cjs').down(queryInterface, Sequelize);
    await require('./20250415110107-create-users.cjs').down(queryInterface, Sequelize);
    await require('./20250415110000-create-museums.cjs').down(queryInterface, Sequelize);
  }
};
