// Returns an object of errors. An empty object means the form is valid.
export function validateForm(formData) {
  const errors = {}

  if (formData.name.trim() === '') {
    errors.name = 'Name is required'
  }

  // something @ something . something (without spaces)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Enter a valid email'
  }

  // exactly 10 digits
  if (!/^\d{10}$/.test(formData.phone)) {
    errors.phone = 'Phone must have 10 digits'
  }

  if (formData.password.length < 6) {
    errors.password = 'Password must have at least 6 characters'
  }

  if (formData.confirmPassword !== formData.password) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return errors
}
