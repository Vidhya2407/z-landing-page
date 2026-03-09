/**
 * Secure Form Component
 * Enterprise-grade form with built-in security features
 * - Input sanitization
 * - CSRF protection
 * - Rate limiting
 * - Real-time validation
 * - XSS prevention
 */

import React, { useState, useEffect } from 'react';
import {
  validateForm,
  sanitizeInput,
  getCSRFToken,
  formRateLimiter,
  logSecurityEvent,
  debounce
} from '../utils/security.js';

const SecureForm = ({
  fields,
  validationRules,
  onSubmit,
  submitButtonText = 'Submit',
  theme = 'light',
  isMobile = false
}) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [csrfToken] = useState(getCSRFToken());
  const [hoveredSubmit, setHoveredSubmit] = useState(false);

  // Initialize form data
  useEffect(() => {
    const initialData = {};
    fields.forEach(field => {
      initialData[field.name] = field.defaultValue || '';
    });
    setFormData(initialData);
  }, [fields]);

  // Real-time validation with debounce
  const validateField = debounce((fieldName, value) => {
    const fieldRule = validationRules[fieldName];
    if (!fieldRule) return;

    const result = validateForm(
      { [fieldName]: value },
      { [fieldName]: fieldRule }
    );

    setErrors(prev => ({
      ...prev,
      [fieldName]: result.errors[fieldName] || ''
    }));
  }, 300);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Sanitize input immediately
    const sanitized = sanitizeInput(value);
    
    setFormData(prev => ({
      ...prev,
      [name]: sanitized
    }));

    // Validate field if it's been touched
    if (touched[name]) {
      validateField(name, sanitized);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validate on blur
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset states
    setSubmitError('');
    setSubmitSuccess(false);

    // Rate limiting check
    const userIdentifier = `form_${csrfToken}`;
    if (!formRateLimiter.isAllowed(userIdentifier)) {
      const remaining = formRateLimiter.getRemainingAttempts(userIdentifier);
      setSubmitError(`Too many submissions. Please wait before trying again.`);
      logSecurityEvent('RATE_LIMIT_EXCEEDED', {
        form: 'contact',
        identifier: userIdentifier,
        remaining
      });
      return;
    }

    // Comprehensive validation
    const validation = validateForm(formData, validationRules);
    
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError('Please correct the errors before submitting.');
      logSecurityEvent('FORM_VALIDATION_FAILED', {
        errors: Object.keys(validation.errors)
      });
      return;
    }

    // Mark all fields as touched
    const allTouched = {};
    fields.forEach(field => {
      allTouched[field.name] = true;
    });
    setTouched(allTouched);

    setIsSubmitting(true);

    try {
      // Add CSRF token to submission
      const secureData = {
        ...validation.sanitized,
        _csrf: csrfToken,
        _timestamp: new Date().toISOString()
      };

      await onSubmit(secureData);
      
      setSubmitSuccess(true);
      
      // Reset form
      const resetData = {};
      fields.forEach(field => {
        resetData[field.name] = '';
      });
      setFormData(resetData);
      setTouched({});
      setErrors({});

      logSecurityEvent('FORM_SUBMITTED_SUCCESS', {
        form: 'contact'
      });

    } catch (error) {
      setSubmitError(error.message || 'Submission failed. Please try again.');
      logSecurityEvent('FORM_SUBMISSION_ERROR', {
        error: error.message
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles = {
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      width: '100%',
    },
    fieldWrapper: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    },
    label: {
      fontSize: isMobile ? '14px' : '15px',
      fontWeight: '500',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
    },
    input: (hasError) => ({
      padding: '1rem',
      fontSize: isMobile ? '15px' : '17px',
      borderRadius: '12px',
      border: `1px solid ${
        hasError 
          ? '#FF3B30' 
          : theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'
      }`,
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#191919',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      transition: 'all 0.2s ease',
      outline: 'none',
      fontFamily: 'inherit',
    }),
    textarea: (hasError) => ({
      padding: '1rem',
      fontSize: isMobile ? '15px' : '17px',
      borderRadius: '12px',
      border: `1px solid ${
        hasError 
          ? '#FF3B30' 
          : theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'
      }`,
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#191919',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      minHeight: '150px',
      fontFamily: 'inherit',
      transition: 'all 0.2s ease',
      outline: 'none',
      resize: 'vertical',
    }),
    error: {
      fontSize: '13px',
      color: '#FF3B30',
      marginTop: '-0.5rem',
    },
    submitButton: (isHovered, disabled) => ({
      backgroundColor: disabled 
        ? '#86868B' 
        : isHovered ? '#00846c' : '#00eaaf',
      color: '#FFFFFF',
      border: 'none',
      padding: '1rem 2rem',
      borderRadius: '980px',
      fontSize: isMobile ? '15px' : '17px',
      fontWeight: '500',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transform: isHovered && !disabled ? 'translateY(-2px)' : 'translateY(0)',
      boxShadow: isHovered && !disabled 
        ? '0 4px 12px rgba(0, 234, 175, 0.3)' 
        : '0 2px 8px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: disabled ? 0.6 : 1,
    }),
    alert: (type) => ({
      padding: '1rem',
      borderRadius: '12px',
      fontSize: '15px',
      marginBottom: '1rem',
      backgroundColor: type === 'error' 
        ? 'rgba(255, 59, 48, 0.1)' 
        : 'rgba(0, 234, 175, 0.1)',
      color: type === 'error' ? '#FF3B30' : '#00846c',
      border: `1px solid ${type === 'error' ? '#FF3B30' : '#00846c'}`,
    }),
    helperText: {
      fontSize: '13px',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      marginTop: '-0.5rem',
    },
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div style={styles.alert('error')}>{submitError}</div>
      )}
      
      {submitSuccess && (
        <div style={styles.alert('success')}>
          Message sent successfully! We'll get back to you soon.
        </div>
      )}

      {fields.map((field) => (
        <div key={field.name} style={styles.fieldWrapper}>
          {field.label && (
            <label htmlFor={field.name} style={styles.label}>
              {field.label}
              {validationRules[field.name]?.required && (
                <span style={{ color: '#FF3B30' }}> *</span>
              )}
            </label>
          )}
          
          {field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field.placeholder}
              style={styles.textarea(errors[field.name] && touched[field.name])}
              disabled={isSubmitting}
              rows={field.rows || 6}
              maxLength={field.maxLength || 5000}
            />
          ) : (
            <input
              id={field.name}
              type={field.type || 'text'}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field.placeholder}
              style={styles.input(errors[field.name] && touched[field.name])}
              disabled={isSubmitting}
              maxLength={field.maxLength || 500}
              autoComplete={field.autoComplete || 'off'}
            />
          )}
          
          {field.helperText && !errors[field.name] && (
            <span style={styles.helperText}>{field.helperText}</span>
          )}
          
          {errors[field.name] && touched[field.name] && (
            <span style={styles.error}>{errors[field.name]}</span>
          )}
        </div>
      ))}

      <input type="hidden" name="_csrf" value={csrfToken} />

      <button
        type="submit"
        style={styles.submitButton(hoveredSubmit, isSubmitting)}
        onMouseEnter={() => setHoveredSubmit(true)}
        onMouseLeave={() => setHoveredSubmit(false)}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : submitButtonText}
      </button>
    </form>
  );
};

export default SecureForm;
