import facilities from '../data/facilities.json';

const withDelay = (value, ms = 300) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const facilityService = {
  getAll: () => withDelay(facilities),
};
