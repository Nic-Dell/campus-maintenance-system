const request = require('supertest');
const app = require('../../app');

async function csrfFrom(agent, pagePath) {
  const response = await agent.get(pagePath);
  const match = response.text.match(/name="_csrf" value="([^"]+)"/);
  if (!match) {
    throw new Error(`No _csrf field found on ${pagePath} (status ${response.status})`);
  }
  return match[1];
}

async function loginAs(email, password = 'test-password') {
  const agent = request.agent(app);
  const csrfToken = await csrfFrom(agent, '/login');
  const response = await agent.post('/login').type('form').send({
    _csrf: csrfToken,
    email,
    password
  });
  if (![302, 303].includes(response.status)) {
    throw new Error(`Login failed for ${email} (status ${response.status})`);
  }
  return agent;
}

module.exports = { csrfFrom, loginAs };
