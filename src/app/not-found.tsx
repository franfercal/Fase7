import React from 'react';
import Link from 'next/link';
import { Home, ArrowRight } from 'lucide-react';

export const metadata = {
  title: '404 — Página no encontrada',
  description: 'La página que buscas no existe en Carpintería Los Artesanos.',
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center bg-background py-20">
      <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mb-6">
        Error 404
      </p>
      <h1 className="font-heading font-light text-7xl md:text-9xl text-border/60 leading-none mb-6 select-none">
        404
      </h1>
      <h2 className="font-heading font-light text-2xl md:text-3xl text-foreground mb-4">
        Página no encontrada
      </h2>
      <p className="text-sm text-muted-foreground max-w-xs mb-10 leading-relaxed">
        La dirección que buscas no existe o ha sido trasladada. Navega de vuelta a nuestro taller.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 hover:bg-primary/90 transition-colors duration-200"
        >
          <Home className="h-3.5 w-3.5" />
          Volver al Inicio
        </Link>
        <Link
          href="/proyectos"
          className="group inline-flex items-center gap-2 border border-border text-foreground text-[10px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 hover:bg-secondary transition-colors duration-200"
        >
          Ver Proyectos
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
