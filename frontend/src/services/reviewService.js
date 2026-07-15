import reviews from '../data/reviews.json';

const withDelay = (value, ms = 300) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const reviewService = {
  getAll: () => withDelay(reviews),
};
