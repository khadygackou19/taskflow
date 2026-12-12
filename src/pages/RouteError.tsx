import { Link, isRouteErrorResponse, useRouteError } from 'react-router';
export function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Erreur inconnue';

  return (
    <section role="alert" className="mx-auto max-w-xl p-8 text-center">
      <h1 className="text-2xl font-bold text-red-700">Une erreur est survenue</h1>
      <p className="mt-2 text-slate-600">{message}</p>
      <Link to="/projects" className="mt-4 inline-block text-indigo-700 underline">
        Retour à l’accueil
      </Link>
    </section>
  );
}