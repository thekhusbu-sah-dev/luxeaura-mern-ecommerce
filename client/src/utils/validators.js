export const validateEmail = (email) =>
  /^\S+@\S+\.\S+$/.test(String(email || '').trim());

export const validatePassword = (password) =>
  String(password || '').length >= 6;

export const validatePhone = (phone) =>
  !phone || /^[+\d\s-]{10,15}$/.test(String(phone).trim());

export const validateShippingForm = (form) => {
  const errors = {};
  if (!form.fullName?.trim()) errors.fullName = 'Full name is required';
  if (!form.phone?.trim() || !validatePhone(form.phone))
    errors.phone = 'Enter a valid phone number';
  if (!form.street?.trim()) errors.street = 'Street address is required';
  if (!form.city?.trim()) errors.city = 'City is required';
  if (!form.state?.trim()) errors.state = 'State is required';
  if (!/^\d{5,6}$/.test(String(form.postalCode || '').trim()))
    errors.postalCode = 'Enter a valid 6-digit PIN code';
  return errors;
};
