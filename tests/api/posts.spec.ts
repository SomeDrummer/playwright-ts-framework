import { test, expect } from '../../src/fixtures';
import type { Post } from '../../src/api/PostsApi';

test('GET /posts/1 returns a well-formed post', async ({ postsApi }) => {
  const response = await postsApi.get(1);
  expect(response.status()).toBe(200);

  const post: Post = await response.json();
  expect(post).toMatchObject({ id: 1, userId: 1 });
  expect(post.title.length).toBeGreaterThan(0);
  expect(post.body.length).toBeGreaterThan(0);
});

test('GET /posts?userId=1 returns only posts from that user', async ({ postsApi }) => {
  const response = await postsApi.list(1);
  expect(response.status()).toBe(200);

  const posts: Post[] = await response.json();
  expect(posts).toHaveLength(10);
  for (const post of posts) {
    expect(post.userId).toBe(1);
  }
});

test('POST /posts echoes the payload and assigns an id', async ({ postsApi }) => {
  const payload = {
    userId: 7,
    title: 'framework demo',
    body: 'created from a Playwright API test',
  };

  const response = await postsApi.create(payload);
  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject({ ...payload, id: expect.any(Number) });
});

test('GET /posts/999999 returns 404 for an unknown post', async ({ postsApi }) => {
  const response = await postsApi.get(999999);
  expect(response.status()).toBe(404);
});
