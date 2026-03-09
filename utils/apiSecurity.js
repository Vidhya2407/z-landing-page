import SecurityUtils from './security.js';
import { SecurityConfig } from './securityConfig.js';

const apiRateLimiter = SecurityUtils.createRateLimiter(
  SecurityConfig.rateLimits.apiCalls.maxAttempts,
  SecurityConfig.rateLimits.apiCalls.windowMs
);

const ApiSecurity = {
  secureRequest: async (url, options = {}) => {
    const limitCheck = apiRateLimiter('api');
    if (!limitCheck.allowed) {
      throw new Error(`Rate limit exceeded. Retry in ${limitCheck.retryAfter}s`);
    }

    const csrfToken = SecurityUtils.getCookie('csrf_token');
    
    const secureOptions = {
      ...options,
      headers: {
        ...options.headers,
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken,
        'X-Requested-With': 'XMLHttpRequest'
      },
      credentials: 'same-origin',
      mode: 'cors'
    };

    if (options.body && typeof options.body === 'object') {
      secureOptions.body = JSON.stringify({
        ...options.body,
        _csrf: csrfToken,
        _timestamp: Date.now()
      });
    }

    try {
      const response = await fetch(url, secureOptions);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return await response.text();
    } catch (error) {
      console.error('API Request failed:', error.message);
      throw error;
    }
  },

  get: (url, options = {}) => {
    return ApiSecurity.secureRequest(url, {
      ...options,
      method: 'GET'
    });
  },

  post: (url, data, options = {}) => {
    return ApiSecurity.secureRequest(url, {
      ...options,
      method: 'POST',
      body: data
    });
  },

  put: (url, data, options = {}) => {
    return ApiSecurity.secureRequest(url, {
      ...options,
      method: 'PUT',
      body: data
    });
  },

  delete: (url, options = {}) => {
    return ApiSecurity.secureRequest(url, {
      ...options,
      method: 'DELETE'
    });
  },

  uploadFile: async (url, file, additionalData = {}) => {
    if (!SecurityUtils.validateContentType(file, SecurityConfig.validation.allowedFileTypes)) {
      throw new Error('File type not allowed');
    }

    if (!SecurityUtils.validateFileSize(file, SecurityConfig.validation.maxFileSize)) {
      throw new Error(`File size exceeds ${SecurityConfig.validation.maxFileSize}MB`);
    }

    const formData = new FormData();
    formData.append('file', file);
    
    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const csrfToken = SecurityUtils.getCookie('csrf_token');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'X-CSRF-Token': csrfToken
      },
      body: formData,
      credentials: 'same-origin'
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    return await response.json();
  },

  validateResponse: (data, schema) => {
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid response format');
    }

    const requiredFields = Object.keys(schema);
    const missingFields = requiredFields.filter(field => !(field in data));
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    return true;
  }
};

export default ApiSecurity;
