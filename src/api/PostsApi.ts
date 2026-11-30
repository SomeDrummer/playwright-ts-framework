import { APIRequestContext, APIResponse } from '@playwright/test';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export type NewPost = Omit<Post, 'id'>;

/**
 * Thin client over the /posts resource. It returns the raw APIResponse so the
 * tests decide what to assert (status, headers, body) instead of the client.
 */
export class PostsApi {
  constructor(private readonly request: APIRequestContext) {}

  list(userId?: number): Promise<APIResponse> {
    return this.request.get('/posts', {
      params: userId === undefined ? undefined : { userId },
    });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/posts/${id}`);
  }

  create(post: NewPost): Promise<APIResponse> {
    return this.request.post('/posts', { data: post });
  }
}
