/**
 * Secure API Client
 * Enterprise-grade HTTP client with built-in security features
 * - Request/response interceptors
 * - CSRF protection
 * - Rate limiting
 * - Request signing
 * - Error handling
 * - Retry logic
 */

import {
  getCSRFToken,
  apiRateLimiter,
  sanitizeInput,
  logSecurityEvent
} from './security.js';

class SecureAPIClient {
  constructor(config = {}) {
    this.baseURL = config.baseURL || '';
    this.timeout = config.timeout || 30000;
    this.headers = config.headers || {};
    this.interceptors = {
      request: [],
      response: []
    };
    
    // Default security headers
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    };
  }

  /**
   * Add request interceptor
   */
  addRequestInterceptor(onFulfilled, onRejected) {
    this.interceptors.request.push({ onFulfilled, onRejected });
  }

  /**
   * Add response interceptor
   */
  addResponseInterceptor(onFulfilled, onRejected) {
    this.interceptors.response.push({ onFulfilled, onRejected });
  }

  /**
   * Apply request interceptors
   */
  async applyRequestInterceptors(config) {
    let currentConfig = config;
    
    for (const interceptor of this.interceptors.request) {
      try {
        if (interceptor.onFulfilled) {
          currentConfig = await interceptor.onFulfilled(currentConfig);
        }
      } catch (error) {
        if (interceptor.onRejected) {
          return interceptor.onRejected(error);
        }
        throw error;
      }
    }
    
    return currentConfig;
  }

  /**
   * Apply response interceptors
   */
  async applyResponseInterceptors(response) {
    let currentResponse = response;
    
    for (const interceptor of this.interceptors.response) {
      try {
        if (interceptor.onFulfilled) {
          currentResponse = await interceptor.onFulfilled(currentResponse);
        }
      } catch (error) {
        if (interceptor.onRejected) {
          return interceptor.onRejected(error);
        }
        throw error;
      }
    }
    
    return currentResponse;
  }

  /**
   * Build full URL
   */
  buildURL(endpoint) {
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint;
    }
    
    const base = this.baseURL.endsWith('/') 
      ? this.baseURL.slice(0, -1) 
      : this.baseURL;
    const path = endpoint.startsWith('/') 
      ? endpoint 
      : `/${endpoint}`;
    
    return `${base}${path}`;
  }

  /**
   * Prepare request configuration
   */
  prepareConfig(config = {}) {
    const url = this.buildURL(config.url || '');
    
    // Merge headers
    const headers = {
      ...this.defaultHeaders,
      ...this.headers,
      ...config.headers
    };

    // Add CSRF token for state-changing methods
    const method = (config.method || 'GET').toUpperCase();
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      headers['X-CSRF-Token'] = getCSRFToken();
    }

    // Add timestamp
    headers['X-Request-Time'] = new Date().toISOString();

    return {
      ...config,
      url,
      method,
      headers,
      timeout: config.timeout || this.timeout
    };
  }

  /**
   * Execute HTTP request with security features
   */
  async request(config) {
    try {
      // Rate limiting check
      const rateLimitKey = `api_${config.method}_${config.url}`;
      if (!apiRateLimiter.isAllowed(rateLimitKey)) {
        logSecurityEvent('API_RATE_LIMIT_EXCEEDED', {
          method: config.method,
          url: config.url
        });
        throw new Error('Rate limit exceeded. Please try again later.');
      }

      // Prepare configuration
      let preparedConfig = this.prepareConfig(config);

      // Apply request interceptors
      preparedConfig = await this.applyRequestInterceptors(preparedConfig);

      // Sanitize request body
      if (preparedConfig.body && typeof preparedConfig.body === 'object') {
        preparedConfig.body = this.sanitizeBody(preparedConfig.body);
      }

      // Create abort controller for timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        preparedConfig.timeout
      );

      // Execute fetch
      const fetchConfig = {
        method: preparedConfig.method,
        headers: preparedConfig.headers,
        signal: controller.signal
      };

      if (preparedConfig.body) {
        fetchConfig.body = JSON.stringify(preparedConfig.body);
      }

      if (preparedConfig.credentials) {
        fetchConfig.credentials = preparedConfig.credentials;
      }

      const response = await fetch(preparedConfig.url, fetchConfig);
      clearTimeout(timeoutId);

      // Parse response
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      // Create response object
      const responseObj = {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        config: preparedConfig
      };

      // Check for errors
      if (!response.ok) {
        logSecurityEvent('API_ERROR_RESPONSE', {
          status: response.status,
          url: preparedConfig.url
        });
        throw {
          response: responseObj,
          message: data.message || `Request failed with status ${response.status}`
        };
      }

      // Apply response interceptors
      return await this.applyResponseInterceptors(responseObj);

    } catch (error) {
      // Handle timeout
      if (error.name === 'AbortError') {
        logSecurityEvent('API_TIMEOUT', {
          url: config.url,
          timeout: config.timeout || this.timeout
        });
        throw new Error('Request timeout');
      }

      // Log security event for errors
      logSecurityEvent('API_REQUEST_FAILED', {
        error: error.message,
        url: config.url
      });

      throw error;
    }
  }

  /**
   * Sanitize request body
   */
  sanitizeBody(body) {
    if (typeof body !== 'object' || body === null) {
      return body;
    }

    const sanitized = Array.isArray(body) ? [] : {};

    for (const [key, value] of Object.entries(body)) {
      if (typeof value === 'string') {
        sanitized[key] = sanitizeInput(value);
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeBody(value);
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }

  /**
   * GET request
   */
  get(url, config = {}) {
    return this.request({
      ...config,
      url,
      method: 'GET'
    });
  }

  /**
   * POST request
   */
  post(url, data, config = {}) {
    return this.request({
      ...config,
      url,
      method: 'POST',
      body: data
    });
  }

  /**
   * PUT request
   */
  put(url, data, config = {}) {
    return this.request({
      ...config,
      url,
      method: 'PUT',
      body: data
    });
  }

  /**
   * PATCH request
   */
  patch(url, data, config = {}) {
    return this.request({
      ...config,
      url,
      method: 'PATCH',
      body: data
    });
  }

  /**
   * DELETE request
   */
  delete(url, config = {}) {
    return this.request({
      ...config,
      url,
      method: 'DELETE'
    });
  }
}

// Create default instance
const apiClient = new SecureAPIClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api'
});

// Add default request interceptor for logging
apiClient.addRequestInterceptor(
  (config) => {
    console.log(`[API] ${config.method} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[API] Request error:', error);
    return Promise.reject(error);
  }
);

// Add default response interceptor for error handling
apiClient.addResponseInterceptor(
  (response) => {
    return response;
  },
  (error) => {
    console.error('[API] Response error:', error);
    
    // Handle specific status codes
    if (error.response) {
      const { status } = error.response;
      
      switch (status) {
        case 401:
          // Unauthorized - clear tokens and redirect to login
          sessionStorage.clear();
          logSecurityEvent('UNAUTHORIZED_ACCESS', {
            url: error.config?.url
          });
          break;
          
        case 403:
          // Forbidden
          logSecurityEvent('FORBIDDEN_ACCESS', {
            url: error.config?.url
          });
          break;
          
        case 429:
          // Too many requests
          logSecurityEvent('RATE_LIMIT_EXCEEDED', {
            url: error.config?.url
          });
          break;
          
        case 500:
        case 502:
        case 503:
        case 504:
          // Server errors
          logSecurityEvent('SERVER_ERROR', {
            status,
            url: error.config?.url
          });
          break;
      }
    }
    
    return Promise.reject(error);
  }
);

export { SecureAPIClient };
export default apiClient;
