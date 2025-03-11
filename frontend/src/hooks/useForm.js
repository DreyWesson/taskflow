import { useState, useCallback } from 'react';

const useForm = (initialValues, validateFn, submitFn, onSuccess, clearErrorFn, options = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [submitAttempted, setSubmitAttempted] = useState(false);
  
  const defaultOptions = {
    resetAfterSubmit: false,
    successMessage: 'Submitted successfully'
  };
  
  const formOptions = { ...defaultOptions, ...options };
  
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    
    const inputValue = type === 'checkbox' ? checked : value;
    
    setValues(prevValues => ({
      ...prevValues,
      [name]: inputValue
    }));
    
    if (errors[name]) {
      setErrors(prevErrors => {
        const newErrors = { ...prevErrors };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    if (success) {
      setSuccess(() => '');
    }

    if (clearErrorFn) {
      clearErrorFn();
    }
  }, [errors, success, clearErrorFn]);

  const setValue = useCallback((name, value) => {
    setValues(prevValues => ({
      ...prevValues,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prevErrors => {
        const newErrors = { ...prevErrors };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [errors]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setSuccess('');
    setSubmitAttempted(false);
  }, [initialValues]);
  
  const handleSubmit = useCallback(async (e) => {
    if (e) {
      e.preventDefault();
    }
    
    setSubmitAttempted(true);
    
    if (validateFn) {
      const validationErrors = validateFn(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
    }
    
    setIsSubmitting(true);
    try {
      await submitFn(values);
      
      if (formOptions.resetAfterSubmit) {
        setValues(initialValues);
      }
      
      setErrors({});
      
      setSuccess(formOptions.successMessage);
      
      if (onSuccess) {
        onSuccess(values);
      }
    } catch (err) {
      console.error('Form submission error:', err);

      setErrors(prevErrors => ({
        ...prevErrors,
        submit: err.message || 'Failed to submit'
      }));
    } finally {
      setIsSubmitting(false);
    }
  }, [validateFn, submitFn, values, initialValues, formOptions, onSuccess]);

  const setFormValues = useCallback((newValues) => {
    setValues(prev => ({
      ...prev,
      ...newValues
    }));
  }, []);

  const setError = useCallback((field, message) => {
    setErrors(prev => ({
      ...prev,
      [field]: message
    }));
  }, []);

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);
  
  const clearSuccess = useCallback(() => {
    setSuccess('');
  }, []);
  
  return {
    // State
    values,
    errors,
    isSubmitting,
    success,
    submitAttempted,
    
    // Handlers
    handleChange,
    handleSubmit,
    setValue,
    setFormValues,
    setError,
    clearErrors,
    clearSuccess,
    resetForm
  };
};

export default useForm;