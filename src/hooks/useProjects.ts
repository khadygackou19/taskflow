import { fetchMemberships, fetchProject } from '../api/projectsApi';
import { useRequest } from './useRequest';

export function useMemberships(userId: number) {
  const { data, isLoading, error, reload } = useRequest(
    (signal) => fetchMemberships(userId, signal),
    [userId],
  );
  return { memberships: data ?? [], isLoading, error, reload };
}

export function useProject(projectId: number) {
  const { data, isLoading, error, reload } = useRequest(
    (signal) => fetchProject(projectId, signal),
    [projectId],
  );
  return { project: data, isLoading, error, reload };
}