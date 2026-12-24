const request = require('supertest');
const { expect } = require('chai');

const api = request('https://gorest.co.in/public/v3');

describe('Users API: read operations', () => {
  it('GET /users returns a list of users', async () => {
    const res = await api
      .get('/users')
      .query({ 'page[size]': 5 })
      .expect(200)
      .expect('Content-Type', /json/);

    expect(res.body.data).to.be.an('array').with.length.of.at.most(5);
    expect(res.body.data[0]).to.include.keys('id', 'name', 'email', 'status');
  });

  it('GET /users/:id returns one user', async () => {
    const list = await api.get('/users').expect(200);
    const { id } = list.body.data[0];

    const res = await api.get(`/users/${id}`).expect(200);

    expect(res.body.id).to.equal(id);
  });

  it('GET /users/:id returns 404 for a missing user', async () => {
    await api.get('/users/00000000-0000-7000-8000-000000000000').expect(404);
  });

  it('POST /users without a token returns 401', async () => {
    await api
      .post('/users')
      .send({ name: 'Test User', email: 'test@example.com' })
      .expect(401);
  });
});