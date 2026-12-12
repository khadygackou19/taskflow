import type { CommentWithUser } from './types';
import { http } from './http';


export function fetchComments(taskId: number, signal?: AbortSignal): Promise<CommentWithUser[]> {
  return http<CommentWithUser[]>(
    `/comments?taskId=${taskId}&_expand=user&_sort=createdAt&_order=asc`,
    { signal },
  );
}