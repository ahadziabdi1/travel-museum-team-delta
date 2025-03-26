export function validatePassword(password) {
  const regex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;

  if (!regex.test(password)) {
    return 'Password must be at least 8 characters long, contain letters and numbers.';
  }

  return ''; 
}
