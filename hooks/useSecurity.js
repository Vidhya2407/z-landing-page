import { useState, useEffect, useCallback } from 'react';
import SecurityUtils from '../utils/security.js';
import { SecurityConfig } from '../utils/securityConfig.js';

export const useSecurity = () => {
  const [csrfToken, setCsrfToken] = useState('');
  const [isSecure, setIsSecure] = useState(false);

  useEffect(() => {
    const token = SecurityUtils.generateCSRFToken();
    setCsrfToken(token);
    SecurityUtils.setSecureCookie('csrf_token', token, 1);

    SecurityUtils.preventClickjacking();
    SecurityUtils.enforceHTTPS();
    
    setIsSecure(true);
  }, []);

  return {
    csrfToken,
    isSecure,
    sanitizeInput: SecurityUtils.sanitizeInput,
    validateEmail: SecurityUtils.validateEmail,
    preventXSS: SecurityUtils.preventXSS,
    encodeForHTML: SecurityUtils.encodeForHTML
  };
};

export const useRateLimiter = (key, config) => {
  const [limiter] = useState(() => 
    SecurityUtils.createRateLimiter(
      config.maxAttempts || 3,
      config.windowMs || 60000
    )
  );

  const checkLimit = useCallback(() => {
    return limiter(key);
  }, [limiter, key]);

  return { checkLimit };
};

export const useFormValidation = (initialValues, validationRules) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback((name, value) => {
    const rules = validationRules[name];
    if (!rules) return '';

    if (rules.required && !value) {
      return 'This field is required';
    }

    if (rules.email && !SecurityUtils.validateEmail(value)) {
      return 'Invalid email address';
    }

    if (rules.minLength && value.length < rules.minLength) {
      return `Minimum length is ${rules.minLength} characters`;
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      return `Maximum length is ${rules.maxLength} characters`;
    }

    if (rules.pattern && !rules.pattern.test(value)) {
      return rules.patternMessage || 'Invalid format';
    }

    if (SecurityUtils.checkSQLInjection(value)) {
      return 'Invalid input detected';
    }

    return '';
  }, [validationRules]);

  const handleChange = useCallback((name, value) => {
    const sanitized = SecurityUtils.preventXSS(SecurityUtils.sanitizeInput(value));
    setValues(prev => ({ ...prev, [name]: sanitized }));
    
    if (touched[name]) {
      const error = validateField(name, sanitized);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [touched, validateField]);

  const handleBlur = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, values[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  }, [values, validateField]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    Object.keys(validationRules).forEach(name => {
      const error = validateField(name, values[name]);
      if (error) newErrors[name] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [values, validationRules, validateField]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    setValues
  };
};

export default useSecurity;
