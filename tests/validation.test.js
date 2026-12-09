const { validateMaintenanceRequest } = require('../utils/maintenanceRequestValidation');

const options = {
  categories: ['Electrical', 'Plumbing'],
  priorities: ['Low', 'Normal', 'High', 'Urgent'],
  buildings: ['Administration Building', 'CSPC Chapel']
};
const validRequest = {
  title: 'Leaking sink',
  category: 'Plumbing',
  building: 'Administration Building',
  room: 'Room 101',
  priority: 'High',
  description: 'The sink leaks below the basin.'
};

describe('validateMaintenanceRequest', () => {
  it('accepts a complete valid request', () => {
    const result = validateMaintenanceRequest(validRequest, options);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('rejects a category outside the allowed list', () => {
    const result = validateMaintenanceRequest({ ...validRequest, category: 'Documents' }, options);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Choose a valid maintenance category.');
  });

  it.each([
    ['4 characters below minimum', false, 'Leak'],
    ['5 characters at minimum', true, 'Leaks'],
    ['100 characters at maximum', true, 'x'.repeat(100)],
    ['101 characters above maximum', false, 'x'.repeat(101)]
  ])('validates title length: %s', (_label, expected, title) => {
    expect(validateMaintenanceRequest({ ...validRequest, title }, options).valid).toBe(expected);
  });

  it.each([
    ['19 characters below minimum', false, 'x'.repeat(19)],
    ['20 characters at minimum', true, 'x'.repeat(20)],
    ['2,000 characters at maximum', true, 'x'.repeat(2000)],
    ['2,001 characters above maximum', false, 'x'.repeat(2001)]
  ])('validates description length: %s', (_label, expected, description) => {
    expect(validateMaintenanceRequest({ ...validRequest, description }, options).valid).toBe(expected);
  });

  it.each([
    ['40 characters at maximum', true, 'R'.repeat(40)],
    ['41 characters above maximum', false, 'R'.repeat(41)]
  ])('validates room length: %s', (_label, expected, room) => {
    expect(validateMaintenanceRequest({ ...validRequest, room }, options).valid).toBe(expected);
  });

  it('rejects a building outside the campus list', () => {
    const result = validateMaintenanceRequest({ ...validRequest, building: 'Unknown Hall' }, options);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Choose a campus building from the list.');
  });

  it('rejects an unsupported priority', () => {
    const result = validateMaintenanceRequest({ ...validRequest, priority: 'Immediate' }, options);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Choose a valid priority.');
  });

  it('trims surrounding whitespace before checking limits', () => {
    const result = validateMaintenanceRequest({
      ...validRequest,
      title: '  Leaking sink  ',
      description: '  The sink leaks below the basin.  '
    }, options);
    expect(result.valid).toBe(true);
    expect(result.value.title).toBe('Leaking sink');
    expect(result.value.description).toBe('The sink leaks below the basin.');
  });

  it('accepts ñ and apostrophes in free text', () => {
    const result = validateMaintenanceRequest({
      ...validRequest,
      description: "Peñafrancia Hall: O'Brien's sink is leaking."
    }, options);
    expect(result.valid).toBe(true);
  });

  it('returns validation errors for a missing body without throwing', () => {
    const result = validateMaintenanceRequest();
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
