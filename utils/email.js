function isValidEmailForRole(email, role) {
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  if (['student', 'faculty'].includes(role)) return email.endsWith('@my.edu.ph');
  if (role === 'staff') return email.endsWith('@gmail.com');
  return true;
}

module.exports = { isValidEmailForRole };
