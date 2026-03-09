export const SecurityConfig = {
  csp: {
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'"],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'https:'],
    'font-src': ["'self'", 'data:'],
    'connect-src': ["'self'", 'https://api.zero-carbon.de'],
    'frame-ancestors': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'upgrade-insecure-requests': []
  },

  securityHeaders: {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()'
  },

  rateLimits: {
    contactForm: {
      maxAttempts: 3,
      windowMs: 60000
    },
    apiCalls: {
      maxAttempts: 100,
      windowMs: 60000
    },
    login: {
      maxAttempts: 5,
      windowMs: 300000
    }
  },

  validation: {
    maxInputLength: {
      name: 100,
      email: 255,
      message: 5000,
      subject: 200
    },
    allowedFileTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
    maxFileSize: 5
  },

  session: {
    timeout: 3600000,
    renewThreshold: 300000
  }
};

export const generateCSPString = () => {
  return Object.entries(SecurityConfig.csp)
    .map(([key, values]) => {
      if (values.length === 0) return key;
      return `${key} ${values.join(' ')}`;
    })
    .join('; ');
};

export default SecurityConfig;
