'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // users → museums
    await queryInterface.addConstraint('users', {
      fields: ['museum_id'],
      type: 'foreign key',
      name: 'fk_users_museum',
      references: {
        table: 'museums',
        field: 'museum_id'
      },
      onDelete: 'SET NULL'
    });

    // notifications → users (sender)
    await queryInterface.addConstraint('notifications', {
      fields: ['sender_id'],
      type: 'foreign key',
      name: 'fk_notifications_sender',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // notifications → users (receiver)
    await queryInterface.addConstraint('notifications', {
      fields: ['receiver_id'],
      type: 'foreign key',
      name: 'fk_notifications_receiver',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // reviews → users
    await queryInterface.addConstraint('reviews', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_reviews_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // reviews → exhibitions
    await queryInterface.addConstraint('reviews', {
      fields: ['exhibition_id'],
      type: 'foreign key',
      name: 'fk_reviews_exhibition',
      references: {
        table: 'exhibitions',
        field: 'exhibition_id'
      },
      onDelete: 'CASCADE'
    });

    // paintings → artists
    await queryInterface.addConstraint('paintings', {
      fields: ['artist_id'],
      type: 'foreign key',
      name: 'fk_paintings_artist',
      references: {
        table: 'artists',
        field: 'artist_id'
      },
      onDelete: 'CASCADE'
    });

    // paintings → users
    await queryInterface.addConstraint('paintings', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_paintings_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // painting_status → paintings
    await queryInterface.addConstraint('painting_status', {
      fields: ['painting_id'],
      type: 'foreign key',
      name: 'fk_painting_status_painting',
      references: {
        table: 'paintings',
        field: 'painting_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibitions → users
    await queryInterface.addConstraint('exhibitions', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_exhibitions_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibitions → museums
    await queryInterface.addConstraint('exhibitions', {
      fields: ['museum_id'],
      type: 'foreign key',
      name: 'fk_exhibitions_museum',
      references: {
        table: 'museums',
        field: 'museum_id'
      },
      onDelete: 'CASCADE'
    });

    // artists → users
    await queryInterface.addConstraint('artists', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_artists_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // favorites → users
    await queryInterface.addConstraint('favorites', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_favorites_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // favorites → paintings
    await queryInterface.addConstraint('favorites', {
      fields: ['painting_id'],
      type: 'foreign key',
      name: 'fk_favorites_painting',
      references: {
        table: 'paintings',
        field: 'painting_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibition_paintings → exhibitions
    await queryInterface.addConstraint('exhibition_paintings', {
      fields: ['exhibition_id'],
      type: 'foreign key',
      name: 'fk_exhibition_paintings_exhibition',
      references: {
        table: 'exhibitions',
        field: 'exhibition_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibition_paintings → paintings
    await queryInterface.addConstraint('exhibition_paintings', {
      fields: ['painting_id'],
      type: 'foreign key',
      name: 'fk_exhibition_paintings_painting',
      references: {
        table: 'paintings',
        field: 'painting_id'
      },
      onDelete: 'CASCADE'
    });
  },

  async down(queryInterface, Sequelize) {
    // Order doesn't matter in down since constraints are dropped individually
    const constraintNames = [
      'fk_users_museum',
      'fk_notifications_sender',
      'fk_notifications_receiver',
      'fk_reviews_user',
      'fk_reviews_exhibition',
      'fk_paintings_artist',
      'fk_paintings_user',
      'fk_painting_status_painting',
      'fk_exhibitions_user',
      'fk_exhibitions_museum',
      'fk_artists_user',
      'fk_favorites_user',
      'fk_favorites_painting',
      'fk_exhibition_paintings_exhibition',
      'fk_exhibition_paintings_painting'
    ];

    for (const name of constraintNames) {
      await queryInterface.removeConstraint(name.includes('users') ? 'users'
        : name.includes('notifications') ? 'notifications'
        : name.includes('reviews') ? 'reviews'
        : name.includes('paintings') ? 'paintings'
        : name.includes('painting_status') ? 'painting_status'
        : name.includes('exhibitions') ? 'exhibitions'
        : name.includes('artists') ? 'artists'
        : name.includes('favorites') ? 'favorites'
        : 'exhibition_paintings', name);
    }
  }
};
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // users → museums
    await queryInterface.addConstraint('users', {
      fields: ['museum_id'],
      type: 'foreign key',
      name: 'fk_users_museum',
      references: {
        table: 'museums',
        field: 'museum_id'
      },
      onDelete: 'SET NULL'
    });

    // notifications → users (sender)
    await queryInterface.addConstraint('notifications', {
      fields: ['sender_id'],
      type: 'foreign key',
      name: 'fk_notifications_sender',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // notifications → users (receiver)
    await queryInterface.addConstraint('notifications', {
      fields: ['receiver_id'],
      type: 'foreign key',
      name: 'fk_notifications_receiver',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // reviews → users
    await queryInterface.addConstraint('reviews', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_reviews_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // reviews → exhibitions
    await queryInterface.addConstraint('reviews', {
      fields: ['exhibition_id'],
      type: 'foreign key',
      name: 'fk_reviews_exhibition',
      references: {
        table: 'exhibitions',
        field: 'exhibition_id'
      },
      onDelete: 'CASCADE'
    });

    // paintings → artists
    await queryInterface.addConstraint('paintings', {
      fields: ['artist_id'],
      type: 'foreign key',
      name: 'fk_paintings_artist',
      references: {
        table: 'artists',
        field: 'artist_id'
      },
      onDelete: 'CASCADE'
    });

    // paintings → users
    await queryInterface.addConstraint('paintings', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_paintings_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // painting_status → paintings
    await queryInterface.addConstraint('painting_status', {
      fields: ['painting_id'],
      type: 'foreign key',
      name: 'fk_painting_status_painting',
      references: {
        table: 'paintings',
        field: 'painting_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibitions → users
    await queryInterface.addConstraint('exhibitions', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_exhibitions_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibitions → museums
    await queryInterface.addConstraint('exhibitions', {
      fields: ['museum_id'],
      type: 'foreign key',
      name: 'fk_exhibitions_museum',
      references: {
        table: 'museums',
        field: 'museum_id'
      },
      onDelete: 'CASCADE'
    });

    // artists → users
    await queryInterface.addConstraint('artists', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_artists_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // favorites → users
    await queryInterface.addConstraint('favorites', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_favorites_user',
      references: {
        table: 'users',
        field: 'user_id'
      },
      onDelete: 'CASCADE'
    });

    // favorites → paintings
    await queryInterface.addConstraint('favorites', {
      fields: ['painting_id'],
      type: 'foreign key',
      name: 'fk_favorites_painting',
      references: {
        table: 'paintings',
        field: 'painting_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibition_paintings → exhibitions
    await queryInterface.addConstraint('exhibition_paintings', {
      fields: ['exhibition_id'],
      type: 'foreign key',
      name: 'fk_exhibition_paintings_exhibition',
      references: {
        table: 'exhibitions',
        field: 'exhibition_id'
      },
      onDelete: 'CASCADE'
    });

    // exhibition_paintings → paintings
    await queryInterface.addConstraint('exhibition_paintings', {
      fields: ['painting_id'],
      type: 'foreign key',
      name: 'fk_exhibition_paintings_painting',
      references: {
        table: 'paintings',
        field: 'painting_id'
      },
      onDelete: 'CASCADE'
    });
  },

  async down(queryInterface, Sequelize) {
    const constraintMap = {
      'fk_users_museum': 'users',
      'fk_notifications_sender': 'notifications',
      'fk_notifications_receiver': 'notifications',
      'fk_reviews_user': 'reviews',
      'fk_reviews_exhibition': 'reviews',
      'fk_paintings_artist': 'paintings',
      'fk_paintings_user': 'paintings',
      'fk_painting_status_painting': 'painting_status',
      'fk_exhibitions_user': 'exhibitions',
      'fk_exhibitions_museum': 'exhibitions',
      'fk_artists_user': 'artists',
      'fk_favorites_user': 'favorites',
      'fk_favorites_painting': 'favorites',
      'fk_exhibition_paintings_exhibition': 'exhibition_paintings',
      'fk_exhibition_paintings_painting': 'exhibition_paintings',
    };
  
    for (const [constraintName, tableName] of Object.entries(constraintMap)) {
      try {
        await queryInterface.removeConstraint(tableName, constraintName);
        console.log(`Removed constraint ${constraintName} from ${tableName}`);
      } catch (err) {
        console.warn(`Skipped constraint ${constraintName} (maybe already removed)`);
      }
    }
  }
  
};
