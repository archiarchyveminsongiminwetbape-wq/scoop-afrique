'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/auth/two-factor/setup',
      handler: 'two-factor.setup',
      config: {
        policies: ['is-authenticated']
      }
    },
    {
      method: 'POST',
      path: '/auth/two-factor/verify',
      handler: 'two-factor.verify',
      config: {
        policies: ['is-authenticated']
      }
    }
  ]
};
