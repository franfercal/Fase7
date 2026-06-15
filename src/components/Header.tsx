'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Inicio', href: '/' },
  { name: 'Nosotros', href: '/about' },
  { name: 'Proyectos', href: '/proyectos' },
  { name: 'Contacto', href: '/contacto' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed top-[2px] left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-background/96 backdrop-blur-md border-b border-border/60'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="container mx-auto px-6 md:px-10 flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-baseline gap-[3px]">
            <span
              className={cn(
                'font-heading font-semibold text-[1.15rem] tracking-wide transition-colors duration-300',
                scrolled ? 'text-foreground' : 'text-background',
                'group-hover:text-primary'
              )}
            >
              Los Artesanos
            </span>
          </Link>

          {/* nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-[10px] uppercase tracking-[0.15em] font-medium transition-colors duration-200 py-1',
                  'after:absolute after:bottom-0 after:left-0 after:h-px after:transition-all after:duration-300',
                  pathname === item.href
                    ? scrolled
                      ? 'text-foreground after:w-full after:bg-foreground'
                      : 'text-background after:w-full after:bg-background'
                    : scrolled
                      ? 'text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full after:bg-foreground'
                      : 'text-background/60 hover:text-background after:w-0 hover:after:w-full after:bg-background'
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/contacto"
              className={cn(
                'text-[10px] uppercase tracking-[0.15em] font-medium transition-all duration-200',
                'border-b pb-[2px]',
                scrolled
                  ? 'text-foreground border-foreground/30 hover:border-primary hover:text-primary'
                  : 'text-background/80 border-background/30 hover:border-background hover:text-background'
              )}
            >
              Pedir Presupuesto
            </Link>
          </div>

          {/* Mobile */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className={cn(
              'md:hidden p-2 transition-colors duration-200',
              scrolled ? 'text-foreground' : 'text-background'
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-background flex flex-col md:hidden transition-all duration-400 ease-in-out',
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <div className="flex flex-col justify-center h-full px-8 pb-16 gap-2">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'font-heading font-light text-4xl py-3 border-b border-border/40 transition-all duration-300',
                open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4',
                pathname === item.href ? 'text-primary italic' : 'text-foreground hover:text-primary hover:italic'
              )}
              style={{ transitionDelay: open ? `${i * 60 + 80}ms` : '0ms' }}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/contacto"
            className={cn(
              'mt-8 text-[10px] uppercase tracking-[0.18em] font-medium text-muted-foreground hover:text-primary transition-all duration-300',
              open ? 'opacity-100' : 'opacity-0'
            )}
            style={{ transitionDelay: open ? '340ms' : '0ms' }}
          >
            Pedir Presupuesto →
          </Link>
        </div>
      </div>
    </>
  );
}
