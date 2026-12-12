import { Navigate, createBrowserRouter } from 'react-router';
import { RequireAuth } from '../components/RequireAuth';
import { AboutPage } from '../pages/AboutPage';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProjectBoardPage } from '../pages/ProjectBoardPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { RouteError } from '../pages/RouteError';
import { TaskDetailPanel } from '../pages/TaskDetailPanel';
import { AppLayout } from './AppLayout';

export const router = createBrowserRouter([
  // Seule route publique
  { path: '/login', element: <LoginPage /> },
  // Toutes les autres passent par RequireAuth
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <AppLayout />,
        errorElement: <RouteError />,
        children: [
          { index: true, element: <Navigate to="/projects" replace /> },
          { path: 'projects', element: <ProjectsPage /> },
          {
            path: 'projects/:projectId',
            element: <ProjectBoardPage />,
            children: [{ path: 'tasks/:taskId', element: <TaskDetailPanel /> }],
          },
          { path: 'about', element: <AboutPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);