module.exports = {
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
  },
  xss: {
    enabled: true,
    mode: 'block',
  },
  csp: {
    enabled: true,
    policy: ["default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:"],
  },
  xframe: {
    enabled: true,
    value: 'SAMEORIGIN',
  },
  nosniff: true,
  referrerPolicy: 'same-origin',
};
