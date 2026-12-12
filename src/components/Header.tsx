import type { ReactNode } from 'react';

interface HeaderProps {
  children?: ReactNode;
}

export function Header({ children }: HeaderProps) {
  return (
    <header className="bg-indigo-700 px-6 py-4 text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <h1 className="text-xl font-bold">TaskFlow Teams</h1>
        {children}
      </div>
    </header>
  );
}