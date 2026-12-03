import { test, expect } from '@playwright/test';

test('API: GET /posts/1 returns 200 + title', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body).toHaveProperty('title');
  expect(body).toHaveProperty('userId');
});

test('API: POST /posts returns 201 + id', async ({ request }) => {
  const res = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'QA Test', body: 'AI workflow', userId: 1 },
  });
  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body).toHaveProperty('id');
});

test('API: GET /users - 10 users have email + phone', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(res.status()).toBe(200);
  const users = await res.json();
  expect(users.length).toBe(10);
  for (const u of users) {
    expect(u.email).toContain('@');
    expect(u.phone).toBeTruthy();
  }
});

test('API: GET /posts/99999 returns 404', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/posts/99999');
  expect(res.status()).toBe(404);
});