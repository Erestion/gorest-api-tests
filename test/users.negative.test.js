require('dotenv').config({ quiet: true });
const request = require('supertest');
const { expect } = require('chai');

const api = request('https://gorest.co.in/public/v3');

describe('Users API: negative cases', () => {
  const auth = { Authorization: `Bearer ${process.env.GOREST_TOKEN}` };

  const expectInvalidField = async (body, pointer) => {
    const res = await api.post('/users').set(auth).send(body).expect(422);
    const pointers = res.body.errors.map((error) => error.pointer);
    expect(pointers).to.include(pointer);
  };

  it('rejects a user without required fields', async () => {
    await expectInvalidField({}, '/email');
  });

  it('rejects an invalid email', async () => {
    await expectInvalidField({ name: 'Test', email: 'not-an-email' }, '/email');
  });

  it('rejects an unknown status', async () => {
    await expectInvalidField(
      { name: 'Test', email: `s.${Date.now()}@example.com`, status: 'sleeping' },
      '/status'
    );
  });

  it('rejects a duplicate email with 409', async () => {
    const user = { name: 'Test', email: `dup.${Date.now()}@example.com` };
    const first = await api.post('/users').set(auth).send(user).expect(201);

    try {
      await api.post('/users').set(auth).send(user).expect(409);
    } finally {
      await api.delete(`/users/${first.body.id}`).set(auth).expect(204);
    }
  });

  it('rejects a wrong token', async () => {
    await api
      .post('/users')
      .set({ Authorization: 'Bearer wrong-token' })
      .send({})
      .expect(401);
  });

  it('forbids changing read-only sample data', async () => {
    const list = await api.get('/users').expect(200);
    const sample = list.body.data.find((user) => user.read_only);

    await api
      .patch(`/users/${sample.id}`)
      .set(auth)
      .send({ name: 'Changed' })
      .expect(403);
  });
});