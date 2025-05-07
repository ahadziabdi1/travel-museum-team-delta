import { useState, useCallback } from "react";

export function useFormState(initialValues, onSubmitCb, opts = {}) {
  const [formData, setFormData] = useState({ ...initialValues });
  const [isSubmitting, setSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, type, value, checked } = e.target;
    let v = type === "checkbox"
      ? checked
      : type === "number"
        ? Math.max(0, Number(value))
        : value;
    setFormData(fd => ({ ...fd, [name]: v }));
  }, []);

  const handleFileChange = useCallback((field, file, previewUrl) => {
    setFormData(fd => ({
      ...fd,
      [field]: file,
      [`${field}_url`]: previewUrl,
    }));
  }, []);

  const handleSubmit = useCallback(async e => {
    e && e.preventDefault();
    setSubmitting(true);
    try {
      const payload = opts.buildPayload
        ? opts.buildPayload(formData)
        : formData;
      await onSubmitCb(payload);
    } finally {
      setSubmitting(false);
    }
  }, [formData, onSubmitCb, opts]);

  return {
    formData,
    isSubmitting,
    handleChange,
    handleFileChange,
    handleSubmit,
    setFormData,
  };
}
