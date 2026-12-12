import type { MembershipWithProject, Project } from './types';
import { http } from './http';

export function fetchMemberships(
  userId: number,
  signal?: AbortSignal,
): Promise<MembershipWithProject[]> {
  return http<MembershipWithProject[]>(`/memberships?userId=${userId}&_expand=project`, { signal });
}

export function fetchProject(id: number, signal?: AbortSignal): Promise<Project> {
  return http<Project>(`/projects/${id}`, { signal });
}