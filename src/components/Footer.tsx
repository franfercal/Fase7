import React from 'react';
import Link from 'next/link';

const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Nosotros', href: '/about' },
  { name: 'Proyectos', href: '/proyectos' },
  { name: 'Contacto', href: '/contacto' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-20 pb-14 border-b border-background/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="block mb-5 group">
              <span className="font-heading text-2xl font-light text-background/90 group-hover:text-background transition-colors duration-200">
                Los Artesanos
              </span>
            </Link>
            <p className="text-xs text-background/40 leading-relaxed max-w-[220px]">
              Ebanistería a medida desde 1996. Creamos muebles que perduran generaciones.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] font-medium text-background/30 mb-5">
              Páginas
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/55 hover:text-background transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] font-medium text-background/30 mb-5">
              Contacto
            </p>
            <ul className="space-y-3 text-sm text-background/55">
              <li>Calle de la Madera, 42</li>
              <li>28004 Madrid, España</li>
              <li className="pt-1">+34 912 345 678</li>
              <li>contacto@carpinterialosartesanos.com</li>
              <li className="pt-3 text-background/30 text-xs">
                L–V&nbsp;&nbsp;8:00–18:00
                <br />
                Sábados&nbsp;&nbsp;9:00–14:00
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between gap-3 text-[10px] text-background/25 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Carpintería Los Artesanos</p>
          <p>Diseño y alta tecnología en madera</p>
        </div>
      </div>
    </footer>
  );
}
