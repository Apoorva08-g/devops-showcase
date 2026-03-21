const request = require('supertest');
const app = require('../server');

describe('Todo API', () => {

  test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/todos returns array', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/todos creates a new todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ text: 'Test todo' });
    expect(res.statusCode).toBe(201);
    expect(res.body.text).toBe('Test todo');
    expect(res.body.completed).toBe(false);
    expect(res.body.id).toBeDefined();
  });

  test('POST /api/todos returns 400 if text is empty', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ text: '' });
    expect(res.statusCode).toBe(400);
  });

  test('PATCH /api/todos/:id toggles completed', async () => {
    const create = await request(app)
      .post('/api/todos')
      .send({ text: 'Toggle me' });
    const id = create.body.id;

    const res = await request(app).patch(`/api/todos/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  test('DELETE /api/todos/:id removes the todo', async () => {
    const create = await request(app)
      .post('/api/todos')
      .send({ text: 'Delete me' });
    const id = create.body.id;

    const res = await request(app).delete(`/api/todos/${id}`);
    expect(res.statusCode).toBe(200);

    const all = await request(app).get('/api/todos');
    const found = all.body.find(t => t.id === id);
    expect(found).toBeUndefined();
  });

  test('DELETE /api/todos/:id returns 404 for unknown id', async () => {
    const res = await request(app).delete('/api/todos/non-existent-id');
    expect(res.statusCode).toBe(404);
  });

});
