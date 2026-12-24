require('dotenv').config({ quiet: true });
const request = require('supertest');
const { expect } = require('chai');

const api = request('https://gorest.co.in/public/v3');

describe('Users API: CRUD with token', () => {
  const auth = { Authorization: `Bearer ${process.env.GOREST_TOKEN}` };
  const newUser = {
    name: 'Test User',
    email: `test.${Date.now()}@example.com`,
    status: 'active',
  };
  let userId;

  before(() => {
    if (!process.env.GOREST_TOKEN) {
      throw new Error('GOREST_TOKEN is missing. Add it to the .env file.');
    }
  });

  it('POST /users creates a user', async () => {
    const res = await api.post('/users').set(auth).send(newUser).expect(201);

    expect(res.body).to.include(newUser);
    userId = res.body.id;
  });

  it('GET /users/:id returns the created user', async () => {
    const res = await api.get(`/users/${userId}`).set(auth).expect(200);

    expect(res.body.email).to.equal(newUser.email);
  });

  it('PATCH /users/:id updates the user', async () => {
    const res = await api
      .patch(`/users/${userId}`)
      .set(auth)
      .send({ status: 'inactive' })
      .expect(200);

    expect(res.body.status).to.equal('inactive');
    expect(res.body.name).to.equal(newUser.name);
  });

  it('DELETE /users/:id removes the user', async () => {
    await api.delete(`/users/${userId}`).set(auth).expect(204);
    await api.get(`/users/${userId}`).set(auth).expect(404);
  });
});