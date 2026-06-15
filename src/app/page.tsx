import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Armchair, Wand2, Frame } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';
import { services } from '@/data/services';
import { projects } from '@/data/projects';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sofa: Armchair,
  Wrench: Wand2,
  KeyRound: Frame,
};

const blur =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2QyYjQ4YyIvPjwvc3ZnPg==';

export default function HomePage() {
  const recentProjects = projects.slice(0, 3);

  return (
    <div className="flex flex-col w-full">

      <section className="relative w-full h-screen min-h-[580px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/taller-carpinteria.png"
            alt="Taller de carpintería Los Artesanos"
            fill priority sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/10" />
        </div>
        <div className="container mx-auto px-6 md:px-10 pb-16 md:pb-20 relative z-10">
          <p className="text-[9px] uppercase tracking-[0.22em] text-background/50 mb-4"
            style={{ animation: 'fade-in 1s ease both 0.3s' }}>
            Carpintería Los Artesanos · Madrid · Desde 1996
          </p>
          <h1 className="font-heading font-light text-background text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight mb-8 max-w-3xl"
            style={{ animation: 'fade-up 1s ease both 0.5s' }}>
            Arte en madera,<br />
            <em className="italic">creado a mano</em>
          </h1>
          <div className="flex flex-col sm:flex-row gap-3"
            style={{ animation: 'fade-up 1s ease both 0.75s' }}>
            <Link href="/proyectos"
              className="group inline-flex items-center gap-2 bg-background text-foreground text-[10px] uppercase tracking-[0.15em] font-medium px-6 py-3 hover:bg-background/90 transition-colors duration-200">
              Ver Proyectos
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link href="/contacto"
              className="inline-flex items-center gap-2 border border-background/40 text-background/80 text-[10px] uppercase tracking-[0.15em] font-medium px-6 py-3 hover:bg-background/10 hover:border-background/60 hover:text-background transition-all duration-200">
              Pedir Presupuesto
            </Link>
          </div>
        </div>
        <div className="absolute bottom-6 right-8 flex flex-col items-center gap-2 opacity-30"
          style={{ animation: 'fade-in 2s ease both 1.2s' }}>
          <span className="writing-vertical text-background text-[8px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-px h-8 bg-background animate-pulse" />
        </div>
      </section>

      {/*Servicios*/}
      <section className="py-12 md:py-16 bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="flex items-end justify-between mb-10 pb-6 border-b border-border">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mb-1.5">Especialidades</p>
                <h2 className="font-heading font-light text-2xl md:text-3xl text-foreground">Servicios</h2>
              </div>
              <Link href="/contacto"
                className="hidden sm:inline-flex text-[9px] uppercase tracking-[0.14em] font-medium text-muted-foreground hover:text-foreground transition-colors border-b border-transparent hover:border-foreground/30 pb-[2px]">
                Consultar →
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.iconName];
              return (
                <FadeIn key={service.id} delay={i * 100}>
                  <div className="group bg-background p-6 flex flex-col gap-5 border border-border hover:border-primary/30 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center shrink-0">
                        <Icon className="h-4.5 w-4.5 text-primary-foreground" />
                      </div>
                      <span className="font-heading text-5xl font-light text-border leading-none select-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                    <ul className="space-y-1.5 pt-4 border-t border-border">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="w-1 h-1 rounded-full bg-primary shrink-0 mt-1.5" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/*Filosofía*/}
      <section className="py-12 md:py-16 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 items-center">
            <FadeIn direction="left">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-background/35 mb-4">Filosofía</p>
                <h2 className="font-heading font-light text-3xl md:text-4xl text-background leading-[1.08] mb-8">
                  Madera certificada,<br /><em className="italic">técnica heredada</em>
                </h2>
                <div className="space-y-6">
                  {[
                    { n: '01', title: 'Madera Certificada FSC / PEFC', body: 'Toda nuestra materia prima cuenta con sellos de garantía sostenible provenientes de bosques gestionados responsablemente.' },
                    { n: '02', title: 'Acabados Orgánicos', body: 'Utilizamos aceites y barnices libres de disolventes tóxicos que penetran la fibra y permiten que la madera respire.' },
                  ].map(({ n, title, body }) => (
                    <div key={n} className="flex gap-5 items-start">
                      <span className="font-heading text-3xl font-light text-background/15 shrink-0 leading-none w-8">{n}</span>
                      <div>
                        <h4 className="text-sm font-medium text-background mb-1">{title}</h4>
                        <p className="text-xs text-background/45 leading-relaxed">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/about"
                    className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] font-medium text-background/50 hover:text-background border-b border-background/20 hover:border-background/50 pb-[2px] transition-all duration-200">
                    Conocer nuestra historia
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={150}>
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src="/images/mesa-roble.png" alt="Detalle de veta de madera noble"
                  fill placeholder="blur" blurDataURL={blur}
                  sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/*Proyectos recientes*/}
      <section className="py-12 md:py-16 bg-background border-b border-border">
        <div className="container mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="flex items-end justify-between mb-10 pb-6 border-b border-border">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mb-1.5">Galería</p>
                <h2 className="font-heading font-light text-2xl md:text-3xl text-foreground">Proyectos Recientes</h2>
              </div>
              <Link href="/proyectos"
                className="hidden sm:inline-flex text-[9px] uppercase tracking-[0.14em] font-medium text-muted-foreground hover:text-foreground transition-colors border-b border-transparent hover:border-foreground/30 pb-[2px]">
                Ver todos →
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {recentProjects.map((project, i) => (
              <FadeIn key={project.slug} delay={i * 100}>
                <Link href={`/proyectos/${project.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted mb-3">
                    <Image src={project.image} alt={project.title}
                      fill placeholder="blur" blurDataURL={blur}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                  </div>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground mb-1">{project.category}</p>
                  <h3 className="font-heading text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final*/}
      <section className="py-14 md:py-20 bg-foreground text-background text-center">
        <FadeIn>
          <div className="container mx-auto px-6 md:px-10">
            <p className="text-[9px] uppercase tracking-[0.18em] text-background/35 mb-3">Hablemos</p>
            <h2 className="font-heading font-light text-3xl md:text-4xl text-background mb-6 leading-tight">
              ¿Tienes un proyecto en mente?
            </h2>
            <Link href="/contacto"
              className="group inline-flex items-center gap-2 bg-background text-foreground text-[10px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 hover:bg-background/90 transition-colors duration-200">
              Solicitar Presupuesto
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
