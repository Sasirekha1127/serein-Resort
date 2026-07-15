import users from '../data/users.json';

const withDelay = (value, ms = 400) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const userService = {
  getAll: () => withDelay(users),
  getById: (id) => withDelay(users.find((u) => u.id === id) || null),
};
