function validateMaintenanceRequest(input, options = {}) {
  const { categories = [], priorities = [], buildings = [] } = options || {};
  const body = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const value = {};
  for (const field of ['title', 'category', 'building', 'room', 'priority', 'description']) {
    value[field] = typeof body[field] === 'string' ? body[field].trim() : '';
  }

  const errors = [];
  if (value.title.length < 5 || value.title.length > 100) {
    errors.push('Add a clear title between 5 and 100 characters.');
  }
  if (!categories.includes(value.category)) {
    errors.push('Choose a valid maintenance category.');
  }
  if (!buildings.includes(value.building)) {
    errors.push('Choose a campus building from the list.');
  }
  if (value.room.length > 40) {
    errors.push('Room or area must be 40 characters or fewer.');
  }
  if (!priorities.includes(value.priority)) {
    errors.push('Choose a valid priority.');
  }
  if (value.description.length < 20 || value.description.length > 2000) {
    errors.push('Describe the issue in 20 to 2,000 characters so the team can investigate.');
  }

  return { valid: errors.length === 0, errors, value };
}

module.exports = { validateMaintenanceRequest };
