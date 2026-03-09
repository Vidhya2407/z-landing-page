/**
 * Security Configuration
 * Zero-Carbon Platform - Enterprise Security Settings
 * 
 * This file contains all security-related configuration
 * for the Zero-Carbon streaming platform.
 */

export const SECURITY_CONFIG = {
  // ============================================================================
  // CONTENT SECURITY POLICY
  // ============================================================================
  csp: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        // In production, remove 'unsafe-inline' and 'unsafe-eval'
        // Use nonce or hash-based CSP instead
        "'unsafe-inline'",
        "'unsafe-eval'",
        "https://images.unsplash.com"
      ],
      styleSrc: [
        "'self'",
        "'unsafe-inline'" // In production, use hash-based CSP
      ],
      imgSrc: [
        "'self'",
        "data:",
        "https:",
        "blob:",
        "https://images.unsplash.com"
      ],
      fontSrc: [
        "'self'",
        "data:"
      ],
      connectSrc: [
        "'self'",
        "ws://localhost:*",
        "wss://localhost:*",
        "http://localhost:*",
        "https:",
        "https://images.unsplash.com"
      ],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
      upgradeInsecureRequests: true,
      blockAllMixedContent: true
    }
  },

  // ============================================================================
  // AUTHENTICATION & SESSION
  // ============================================================================
  auth: {
    // Session timeout (milliseconds)
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
    
    // Refresh token expiration
    refreshTokenExpiry: 7 * 24 * 60 * 60 * 1000, // 7 days
    
    // Access token expiration
    accessTokenExpiry: 15 * 60 * 1000, // 15 minutes
    
    // Maximum login attempts before lockout
    maxLoginAttempts: 5,
    
    // Lockout duration (milliseconds)
    lockoutDuration: 15 * 60 * 1000, // 15 minutes
    
    // Password requirements
    password: {
      minLength: 12,
      maxLength: 128,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
      preventCommonPatterns: true,
      preventUserInfo: true // Prevent using name, email in password
    },
    
    // Multi-Factor Authentication
    mfa: {
      enabled: false, // Enable in production
      methods: ['totp', 'sms', 'email'],
      requiredForAdmins: true,
      gracePeriod: 30 * 24 * 60 * 60 * 1000 // 30 days to enable MFA
    }
  },

  // ============================================================================
  // RATE LIMITING
  // ============================================================================
  rateLimits: {
    // Login attempts
    login: {
      maxAttempts: 5,
      windowMs: 5 * 60 * 1000, // 5 minutes
      blockDuration: 15 * 60 * 1000 // 15 minutes
    },
    
    // API requests
    api: {
      maxRequests: 100,
      windowMs: 60 * 1000, // 1 minute
      burst: 150 // Allow burst up to 150
    },
    
    // Form submissions
    forms: {
      maxSubmissions: 10,
      windowMs: 60 * 1000, // 1 minute
      blockDuration: 5 * 60 * 1000 // 5 minutes
    },
    
    // Password reset
    passwordReset: {
      maxAttempts: 3,
      windowMs: 60 * 60 * 1000, // 1 hour
      blockDuration: 24 * 60 * 60 * 1000 // 24 hours
    },
    
    // Registration
    registration: {
      maxAttempts: 3,
      windowMs: 60 * 60 * 1000, // 1 hour
      requireEmailVerification: true
    }
  },

  // ============================================================================
  // INPUT VALIDATION
  // ============================================================================
  validation: {
    // Email
    email: {
      maxLength: 254,
      allowedDomains: [], // Empty = allow all, specify to whitelist
      blockedDomains: ['tempmail.com', '10minutemail.com'] // Example blocklist
    },
    
    // Names
    name: {
      minLength: 2,
      maxLength: 100,
      allowedChars: /^[a-zA-ZÀ-ÿ\s'-]+$/
    },
    
    // Phone numbers
    phone: {
      minDigits: 7,
      maxDigits: 15,
      requireCountryCode: false
    },
    
    // Text fields
    text: {
      minLength: 1,
      maxLength: 5000,
      allowHTML: false
    },
    
    // URLs
    url: {
      allowedProtocols: ['http:', 'https:'],
      blockedProtocols: ['javascript:', 'data:', 'vbscript:', 'file:']
    }
  },

  // ============================================================================
  // DATA ENCRYPTION
  // ============================================================================
  encryption: {
    // Algorithm for data at rest
    algorithm: 'AES-256-GCM',
    
    // Key derivation
    keyDerivation: {
      algorithm: 'PBKDF2',
      iterations: 100000,
      saltLength: 32
    },
    
    // Sensitive fields to encrypt
    encryptedFields: [
      'password',
      'apiKey',
      'accessToken',
      'refreshToken',
      'socialSecurityNumber',
      'creditCardNumber',
      'bankAccountNumber'
    ]
  },

  // ============================================================================
  // CORS CONFIGURATION
  // ============================================================================
  cors: {
    // Allowed origins (configure per environment)
    allowedOrigins: [
      'http://localhost:5173',
      'http://localhost:5174',
      'https://zero-carbon.com',
      'https://www.zero-carbon.com'
    ],
    
    // Allowed methods
    allowedMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    
    // Allowed headers
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-CSRF-Token',
      'X-Requested-With'
    ],
    
    // Credentials
    credentials: true,
    
    // Max age
    maxAge: 86400 // 24 hours
  },

  // ============================================================================
  // FILE UPLOAD SECURITY
  // ============================================================================
  fileUpload: {
    // Maximum file size (bytes)
    maxFileSize: 50 * 1024 * 1024, // 50MB
    
    // Allowed MIME types
    allowedMimeTypes: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'video/mp4',
      'video/webm',
      'application/pdf'
    ],
    
    // Allowed extensions
    allowedExtensions: [
      '.jpg',
      '.jpeg',
      '.png',
      '.gif',
      '.webp',
      '.mp4',
      '.webm',
      '.pdf'
    ],
    
    // Scan for malware
    scanForMalware: true,
    
    // Generate unique filenames
    randomizeFilenames: true,
    
    // Store in separate domain
    useCDN: true
  },

  // ============================================================================
  // LOGGING & MONITORING
  // ============================================================================
  logging: {
    // Security events to log
    events: [
      'LOGIN_SUCCESS',
      'LOGIN_FAILURE',
      'LOGOUT',
      'PASSWORD_CHANGE',
      'PASSWORD_RESET_REQUEST',
      'PASSWORD_RESET_SUCCESS',
      'MFA_ENABLED',
      'MFA_DISABLED',
      'PRIVILEGE_ESCALATION',
      'UNAUTHORIZED_ACCESS',
      'RATE_LIMIT_EXCEEDED',
      'SUSPICIOUS_ACTIVITY',
      'DATA_EXPORT',
      'ACCOUNT_DELETION',
      'API_KEY_GENERATED',
      'API_KEY_REVOKED'
    ],
    
    // Log retention (days)
    retentionDays: 90,
    
    // Send alerts for critical events
    alertOnCritical: true,
    
    // Anonymize IP addresses (GDPR compliance)
    anonymizeIPs: true
  },

  // ============================================================================
  // PRIVACY & GDPR
  // ============================================================================
  privacy: {
    // Data minimization
    dataMinimization: true,
    
    // Consent management
    requireConsent: true,
    consentTypes: ['essential', 'analytics', 'marketing'],
    
    // Right to erasure
    allowDataDeletion: true,
    deletionGracePeriod: 30, // days
    
    // Data portability
    allowDataExport: true,
    exportFormats: ['json', 'csv'],
    
    // Cookie settings
    cookies: {
      secure: true,
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    }
  },

  // ============================================================================
  // API SECURITY
  // ============================================================================
  api: {
    // Require API keys
    requireApiKey: true,
    
    // API key format
    apiKeyPrefix: 'zc_',
    apiKeyLength: 32,
    
    // Request signing
    requireRequestSigning: false, // Enable for high-security APIs
    
    // Versioning
    currentVersion: 'v1',
    supportedVersions: ['v1'],
    
    // Pagination limits
    maxPageSize: 100,
    defaultPageSize: 20
  },

  // ============================================================================
  // SECURITY HEADERS
  // ============================================================================
  headers: {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), usb=(), payment=()'
  },

  // ============================================================================
  // THREAT DETECTION
  // ============================================================================
  threatDetection: {
    // Enable anomaly detection
    enabled: true,
    
    // Suspicious patterns
    patterns: {
      // SQL injection
      sqlInjection: [
        'union select',
        'drop table',
        'insert into',
        'delete from',
        'update.*set',
        '--',
        ';--',
        'xp_'
      ],
      
      // XSS
      xss: [
        '<script',
        'javascript:',
        'onerror=',
        'onload=',
        'eval(',
        'alert(',
        'document.cookie'
      ],
      
      // Path traversal
      pathTraversal: [
        '../',
        '..\\',
        '/etc/passwd',
        'c:\\windows'
      ]
    },
    
    // Automated blocking
    autoBlock: true,
    blockDuration: 24 * 60 * 60 * 1000 // 24 hours
  }
};

export default SECURITY_CONFIG;
