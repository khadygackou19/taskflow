import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="py-16 text-center">
      <p className="text-5xl font-bold text-indigo-700 dark:text-indigo-300">404</p>
      <h2 className="mt-2 text-xl font-semibold">Page introuvable</h2>
      <p className="mt-1 text-slate-600 dark:text-slate-300">Cette page ou cette ressource n’existe pas.</p>
      <Link to="/projects" className="mt-4 inline-block text-indigo-700 dark:text-indigo-300 underline">
        Retour aux projets
      </Link>
    </section>
  );
}