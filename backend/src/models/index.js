import sequelize from '../config/sequelize.js';


import User from './users.model.js';
import Notification from './notifications.model.js';
import Artist from './artists.model.js';
import Museum from './museums.model.js';
import Painting from './paintings.model.js';
import Exhibition from './exhibitions.model.js';
import Review from './reviews.model.js';
import Favorite from './favorites.model.js';
import PaintingStatus from './paintingStatus.model.js';
import ExhibitionPainting from './exhibitionPaintings.model.js';

const models = {
  sequelize,
  User,
  Notification,
  Artist,
  Museum,
  Painting,
  Exhibition,
  Review,
  Favorite,
  PaintingStatus,
  ExhibitionPainting
};

Object.values(models).forEach(model => {
  if (model?.associate) {
    model.associate(models);
  }
});

export {
  sequelize,
  User,
  Notification,
  Artist,
  Museum,
  Painting,
  Exhibition,
  Review,
  Favorite,
  PaintingStatus,
  ExhibitionPainting,
};

export default models;
