interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className="rounded-md bg-red-100 dark:bg-red-900/40 p-4 text-sm text-red-800 dark:text-red-200">
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 rounded bg-red-700 px-3 py-1 text-white hover:bg-red-800"
        >
          Réessayer
        </button>
      )}
    </div>
  );
}