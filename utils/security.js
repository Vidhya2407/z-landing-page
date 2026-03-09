/**
 * Enterprise-Grade Security Utilities
 * Zero-Carbon Platform - Apple-Level Security Standards
 * 
 * Multi-layered defense-in-depth security implementation for frontend applications
 * Inspired by OWASP Top 10, Apple Security Standards, and industry best practices
 */

// ============================================================================
// XSS PREVENTION & INPUT SANITIZATION
// ============================================================================

/**
 * Sanitize HTML content to prevent XSS attacks
 * Removes dangerous tags, attributes, and JavaScript execution contexts
 * @param {string} input - Raw HTML input
 * @returns {string} Sanitized safe HTML
 */
export const sanitizeHTML = (input) => {
  if (typeof input !== 'string') return '';
  
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

/**
 * Deep sanitization for user input with multiple layers of protection
 * @param {string} input - User input string
 * @returns {string} Sanitized string
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .replace(/eval\(/gi, '') // Remove eval calls
    .replace(/expression\(/gi, '') // Remove CSS expressions
    .slice(0, 10000); // Limit length to prevent DoS
};

/**
 * Sanitize URL to prevent javascript: and data: URIs
 * @param {string} url - URL to sanitize
 * @returns {string} Safe URL or empty string
 */
export const sanitizeURL = (url) => {
  if (typeof url !== 'string') return '';
  
  const trimmedURL = url.trim().toLowerCase();
  
  // Block dangerous protocols
  const dangerousProtocols = ['javascript:', 'data:', 'vbscript:', 'file:'];
  if (dangerousProtocols.some(protocol => trimmedURL.startsWith(protocol))) {
    return '';
  }
  
  // Only allow http(s) and relative URLs
  if (!trimmedURL.startsWith('http://') && 
      !trimmedURL.startsWith('https://') && 
      !trimmedURL.startsWith('/') &&
      !trimmedURL.startsWith('#')) {
    return '';
  }
  
  return url.trim();
};

// ============================================================================
// INPUT VALIDATION
// ============================================================================

/**
 * Email validation with RFC 5322 compliance
 * @param {string} email - Email address to validate
 * @returns {boolean} Validation result
 */
export const validateEmail = (email) => {
  if (typeof email !== 'string') return false;
  
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email) && email.length <= 254;
};

/**
 * Password strength validation
 * Requirements: min 12 chars, uppercase, lowercase, number, special char
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with strength score
 */
export const validatePassword = (password) => {
  if (typeof password !== 'string') {
    return { valid: false, score: 0, errors: ['Invalid password type'] };
  }
  
  const errors = [];
  let score = 0;
  
  if (password.length < 12) errors.push('Minimum 12 characters required');
  if (password.length >= 12) score += 25;
  if (password.length >= 16) score += 10;
  
  if (!/[a-z]/.test(password)) errors.push('Must contain lowercase letter');
  else score += 20;
  
  if (!/[A-Z]/.test(password)) errors.push('Must contain uppercase letter');
  else score += 20;
  
  if (!/[0-9]/.test(password)) errors.push('Must contain number');
  else score += 20;
  
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Must contain special character');
  } else {
    score += 15;
  }
  
  // Check for common patterns
  const commonPatterns = ['123456', 'password', 'qwerty', 'abc123', 'admin'];
  if (commonPatterns.some(pattern => password.toLowerCase().includes(pattern))) {
    errors.push('Contains common pattern');
    score = Math.max(0, score - 30);
  }
  
  return {
    valid: errors.length === 0,
    score: Math.min(100, score),
    strength: score >= 80 ? 'strong' : score >= 60 ? 'medium' : 'weak',
    errors
  };
};

/**
 * Phone number validation (international format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Validation result
 */
export const validatePhone = (phone) => {
  if (typeof phone !== 'string') return false;
  
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  
  // International phone numbers: 7-15 digits
  return digits.length >= 7 && digits.length <= 15;
};

/**
 * Name validation (prevents injection attacks)
 * @param {string} name - Name to validate
 * @returns {boolean} Validation result
 */
export const validateName = (name) => {
  if (typeof name !== 'string') return false;
  
  // Allow letters, spaces, hyphens, apostrophes
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,100}$/;
  return nameRegex.test(name.trim());
};

/**
 * Generic text validation with length and character constraints
 * @param {string} text - Text to validate
 * @param {number} minLength - Minimum length
 * @param {number} maxLength - Maximum length
 * @returns {boolean} Validation result
 */
export const validateText = (text, minLength = 1, maxLength = 5000) => {
  if (typeof text !== 'string') return false;
  
  const trimmed = text.trim();
  return trimmed.length >= minLength && trimmed.length <= maxLength;
};

// ============================================================================
// RATE LIMITING & ABUSE PREVENTION
// ============================================================================

class RateLimiter {
  constructor(maxAttempts = 5, windowMs = 60000) {
    this.attempts = new Map();
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
  }
  
  /**
   * Check if action is allowed for given identifier
   * @param {string} identifier - Unique identifier (IP, user ID, etc.)
   * @returns {boolean} Whether action is allowed
   */
  isAllowed(identifier) {
    const now = Date.now();
    const userAttempts = this.attempts.get(identifier) || [];
    
    // Filter out expired attempts
    const recentAttempts = userAttempts.filter(
      timestamp => now - timestamp < this.windowMs
    );
    
    if (recentAttempts.length >= this.maxAttempts) {
      return false;
    }
    
    // Add new attempt
    recentAttempts.push(now);
    this.attempts.set(identifier, recentAttempts);
    
    return true;
  }
  
  /**
   * Get remaining attempts for identifier
   * @param {string} identifier - Unique identifier
   * @returns {number} Remaining attempts
   */
  getRemainingAttempts(identifier) {
    const now = Date.now();
    const userAttempts = this.attempts.get(identifier) || [];
    const recentAttempts = userAttempts.filter(
      timestamp => now - timestamp < this.windowMs
    );
    
    return Math.max(0, this.maxAttempts - recentAttempts.length);
  }
  
  /**
   * Reset attempts for identifier
   * @param {string} identifier - Unique identifier
   */
  reset(identifier) {
    this.attempts.delete(identifier);
  }
  
  /**
   * Clean up expired entries
   */
  cleanup() {
    const now = Date.now();
    for (const [identifier, attempts] of this.attempts.entries()) {
      const recentAttempts = attempts.filter(
        timestamp => now - timestamp < this.windowMs
      );
      if (recentAttempts.length === 0) {
        this.attempts.delete(identifier);
      } else {
        this.attempts.set(identifier, recentAttempts);
      }
    }
  }
}

// Global rate limiters for different actions
export const loginRateLimiter = new RateLimiter(5, 300000); // 5 attempts per 5 minutes
export const formRateLimiter = new RateLimiter(10, 60000); // 10 submissions per minute
export const apiRateLimiter = new RateLimiter(100, 60000); // 100 requests per minute

// Cleanup rate limiters every 5 minutes
setInterval(() => {
  loginRateLimiter.cleanup();
  formRateLimiter.cleanup();
  apiRateLimiter.cleanup();
}, 300000);

/**
 * Debounce function to prevent rapid-fire submissions
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function to limit execution frequency
 * @param {Function} func - Function to throttle
 * @param {number} limit - Minimum time between executions
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit = 1000) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// ============================================================================
// SECURE STORAGE
// ============================================================================

/**
 * Secure localStorage wrapper with encryption simulation
 * Note: True encryption requires backend implementation
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 */
export const secureLocalStorage = {
  set: (key, value) => {
    try {
      const sanitizedKey = sanitizeInput(key);
      const serialized = JSON.stringify(value);
      // In production, encrypt serialized data here
      localStorage.setItem(sanitizedKey, serialized);
    } catch (error) {
      console.error('Secure storage error:', error);
    }
  },
  
  get: (key) => {
    try {
      const sanitizedKey = sanitizeInput(key);
      const item = localStorage.getItem(sanitizedKey);
      if (!item) return null;
      // In production, decrypt item here
      return JSON.parse(item);
    } catch (error) {
      console.error('Secure storage error:', error);
      return null;
    }
  },
  
  remove: (key) => {
    try {
      const sanitizedKey = sanitizeInput(key);
      localStorage.removeItem(sanitizedKey);
    } catch (error) {
      console.error('Secure storage error:', error);
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Secure storage error:', error);
    }
  }
};

// ============================================================================
// CSRF PROTECTION
// ============================================================================

/**
 * Generate CSRF token
 * @returns {string} CSRF token
 */
export const generateCSRFToken = () => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

/**
 * Get or create CSRF token
 * @returns {string} CSRF token
 */
export const getCSRFToken = () => {
  let token = sessionStorage.getItem('csrf_token');
  if (!token) {
    token = generateCSRFToken();
    sessionStorage.setItem('csrf_token', token);
  }
  return token;
};

/**
 * Validate CSRF token
 * @param {string} token - Token to validate
 * @returns {boolean} Validation result
 */
export const validateCSRFToken = (token) => {
  const storedToken = sessionStorage.getItem('csrf_token');
  return storedToken === token && token.length === 64;
};

// ============================================================================
// CONTENT SECURITY
// ============================================================================

/**
 * Check if content contains potential security threats
 * @param {string} content - Content to check
 * @returns {Object} Security check result
 */
export const checkContentSecurity = (content) => {
  if (typeof content !== 'string') {
    return { safe: false, threats: ['Invalid content type'] };
  }
  
  const threats = [];
  
  // Check for script tags
  if (/<script/i.test(content)) threats.push('Script tag detected');
  
  // Check for event handlers
  if (/on\w+\s*=/i.test(content)) threats.push('Event handler detected');
  
  // Check for dangerous protocols
  if (/javascript:|data:|vbscript:/i.test(content)) {
    threats.push('Dangerous protocol detected');
  }
  
  // Check for iframe
  if (/<iframe/i.test(content)) threats.push('Iframe detected');
  
  // Check for object/embed
  if (/<(object|embed)/i.test(content)) threats.push('Object/Embed tag detected');
  
  // Check for SQL injection patterns
  const sqlPatterns = ['union select', 'drop table', 'insert into', '-- ', 'xp_'];
  if (sqlPatterns.some(pattern => content.toLowerCase().includes(pattern))) {
    threats.push('SQL injection pattern detected');
  }
  
  return {
    safe: threats.length === 0,
    threats
  };
};

// ============================================================================
// SECURE FORM HANDLING
// ============================================================================

/**
 * Comprehensive form validation and sanitization
 * @param {Object} formData - Form data object
 * @param {Object} rules - Validation rules
 * @returns {Object} Validation result
 */
export const validateForm = (formData, rules) => {
  const errors = {};
  const sanitized = {};
  
  for (const [field, value] of Object.entries(formData)) {
    const rule = rules[field];
    if (!rule) continue;
    
    // Sanitize input
    let sanitizedValue = sanitizeInput(value);
    
    // Required field check
    if (rule.required && !sanitizedValue) {
      errors[field] = rule.requiredMessage || `${field} is required`;
      continue;
    }
    
    // Type-specific validation
    if (rule.type === 'email' && !validateEmail(sanitizedValue)) {
      errors[field] = rule.message || 'Invalid email address';
    } else if (rule.type === 'phone' && !validatePhone(sanitizedValue)) {
      errors[field] = rule.message || 'Invalid phone number';
    } else if (rule.type === 'name' && !validateName(sanitizedValue)) {
      errors[field] = rule.message || 'Invalid name';
    } else if (rule.minLength && sanitizedValue.length < rule.minLength) {
      errors[field] = `Minimum ${rule.minLength} characters required`;
    } else if (rule.maxLength && sanitizedValue.length > rule.maxLength) {
      errors[field] = `Maximum ${rule.maxLength} characters allowed`;
    } else if (rule.pattern && !new RegExp(rule.pattern).test(sanitizedValue)) {
      errors[field] = rule.message || 'Invalid format';
    }
    
    // Custom validator
    if (rule.validator && !rule.validator(sanitizedValue)) {
      errors[field] = rule.message || 'Validation failed';
    }
    
    sanitized[field] = sanitizedValue;
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized
  };
};

// ============================================================================
// SECURITY HEADERS VALIDATION
// ============================================================================

/**
 * Check if security headers are properly configured
 * @returns {Object} Security headers status
 */
export const checkSecurityHeaders = async () => {
  try {
    const response = await fetch(window.location.href);
    const headers = response.headers;
    
    return {
      csp: headers.get('content-security-policy') !== null,
      hsts: headers.get('strict-transport-security') !== null,
      xFrameOptions: headers.get('x-frame-options') !== null,
      xContentTypeOptions: headers.get('x-content-type-options') !== null,
      referrerPolicy: headers.get('referrer-policy') !== null,
      permissionsPolicy: headers.get('permissions-policy') !== null
    };
  } catch (error) {
    console.error('Security headers check failed:', error);
    return null;
  }
};

// ============================================================================
// SECURITY MONITORING
// ============================================================================

/**
 * Log security event
 * @param {string} eventType - Type of security event
 * @param {Object} details - Event details
 */
export const logSecurityEvent = (eventType, details = {}) => {
  const event = {
    type: eventType,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    ...details
  };
  
  // In production, send to security monitoring service
  console.warn('[SECURITY EVENT]', event);
  
  // Store locally for debugging (remove in production)
  try {
    const events = JSON.parse(localStorage.getItem('security_events') || '[]');
    events.push(event);
    // Keep only last 100 events
    if (events.length > 100) events.shift();
    localStorage.setItem('security_events', JSON.stringify(events));
  } catch (error) {
    console.error('Failed to log security event:', error);
  }
};

// ============================================================================
// BROWSER SECURITY
// ============================================================================

/**
 * Prevent clickjacking attacks by ensuring page is not in iframe
 * Uses framebusting technique with X-Frame-Options backup
 */
export const preventClickjacking = () => {
  try {
    if (window.self !== window.top) {
      logSecurityEvent('clickjacking_attempt', {
        topLocation: document.referrer,
        message: 'Page loaded in iframe - potential clickjacking'
      });
      
      // Attempt to break out of iframe
      window.top.location = window.self.location;
      
      // If that fails, hide content
      document.body.style.display = 'none';
    }
  } catch (error) {
    // If we can't access window.top (cross-origin), assume we're in an iframe
    logSecurityEvent('clickjacking_blocked', {
      message: 'Cross-origin iframe detected',
      error: error.message
    });
    document.body.style.display = 'none';
  }
};

/**
 * Enforce HTTPS in production
 * Redirects HTTP requests to HTTPS
 */
export const enforceHTTPS = () => {
  if (typeof window === 'undefined') return;
  
  const isProduction = process.env.NODE_ENV === 'production';
  const isLocalhost = window.location.hostname === 'localhost' || 
                      window.location.hostname === '127.0.0.1';
  const isHTTP = window.location.protocol === 'http:';
  
  if (isProduction && !isLocalhost && isHTTP) {
    logSecurityEvent('https_redirect', {
      from: window.location.href,
      message: 'Redirecting HTTP to HTTPS'
    });
    
    window.location.href = window.location.href.replace('http://', 'https://');
  }
};

// ============================================================================
// EXPORT ALL UTILITIES
// ============================================================================

export default {
  // Input sanitization
  sanitizeHTML,
  sanitizeInput,
  sanitizeURL,
  
  // Validation
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
  validateText,
  validateForm,
  
  // Rate limiting
  loginRateLimiter,
  formRateLimiter,
  apiRateLimiter,
  debounce,
  throttle,
  
  // Storage
  secureLocalStorage,
  
  // CSRF
  generateCSRFToken,
  getCSRFToken,
  validateCSRFToken,
  
  // Content security
  checkContentSecurity,
  checkSecurityHeaders,
  
  // Browser security
  preventClickjacking,
  enforceHTTPS,
  
  // Monitoring
  logSecurityEvent
};
