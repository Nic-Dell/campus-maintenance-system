function isValidEmailForRole(email, role) {
  const normalizedEmail = email.toLowerCase();
  if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return false;
  if (['student', 'faculty'].includes(role)) return normalizedEmail.endsWith('@my.edu.ph');
  if (role === 'staff') return normalizedEmail.endsWith('@gmail.com');
  if (role === 'admin') {
    return normalizedEmail.endsWith('@my.edu.ph') || normalizedEmail.endsWith('@my.cspc.edu.ph');
  }
  return true;
}

module.exports = { isValidEmailForRole };
