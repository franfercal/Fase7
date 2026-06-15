'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error boundary:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center bg-background py-20">
      <div className="w-14 h-14 bg-destructive/10 flex items-center justify-center mb-8">
        <AlertTriangle className="h-6 w-6 text-destructive" />
      </div>

      <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
        Error inesperado
      </p>
      <h1 className="font-heading font-light text-3xl md:text-4xl text-foreground mb-4">
        Algo ha salido mal
      </h1>
      <p className="text-sm text-muted-foreground max-w-sm mb-10 leading-relaxed">
        Ha ocurrido un error inesperado al cargar esta sección. Por favor, intentalo de nuevo.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => reset()}
          className="group inline-flex items-center gap-2 bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 hover:bg-primary/90 transition-colors duration-200"
        >
          <RefreshCw className="h-3.5 w-3.5 group-hover:rotate-180 transition-transform duration-300" />
          Reintentar
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-border text-foreground text-[10px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 hover:bg-secondary transition-colors duration-200"
        >
          <Home className="h-3.5 w-3.5" />
          Inicio
        </Link>
      </div>
    </div>
  );
}
