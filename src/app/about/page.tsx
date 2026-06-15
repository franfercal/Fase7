import React from 'react';
import Image from 'next/image';
import { Eye, Scissors, Flame, Sparkles, ShieldCheck, Compass, Heart, Leaf } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export const metadata = {
  title: 'Sobre Nosotros',
  description:
    'Toda la historia de Carpintería Los Artesanos y nuestro minucioso proceso de fabricación artesanal de muebles de madera.',
};

const coreValues = [
  { icon: ShieldCheck, title: 'Durabilidad', description: 'Diseñamos y ensamblamos piezas destinadas a durar varias generaciones.' },
  { icon: Compass, title: 'Tradición y Diseño', description: 'Diseño artesanal clásico unido al diseño actual y moderno.' },
  { icon: Heart, title: 'Pasión por el Detalle', description: 'Cada milímetro se lija, alinea y mima de mano de nuestros carpinteros expertos.' },
  { icon: Leaf, title: 'Origen Sostenible', description: 'Apoyamos el medio ambiente consumiendo madera local certificada.' },
];

const steps = [
  { step: '01', title: 'Selección de la Madera', description: 'Visitamos almacenes locales para elegir personalmente cada tablón. Evaluamos la humedad, el grano y las vetas.', icon: Eye },
  { step: '02', title: 'Diseño y Prototipado', description: 'Elaboramos planos detallados a mano o CAD. Definimos los tipos de uniones mecánicas y de cola según el esfuerzo estructural.', icon: Scissors },
  { step: '03', title: 'Corte y Ensamblado', description: 'Cortamos y cepillamos la madera con precisión milimétrica. Realizamos los encajes manualmente con formones y cepillos tradicionales.', icon: Flame },
  { step: '04', title: 'Acabado Orgánico', description: 'Lijamos progresivamente hasta granos ultra-finos. Aplicamos tratamientos de aceites y ceras que penetran la fibra de la madera.', icon: Sparkles },
];

const blur =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2QyYjQ4YyIvPjwvc3ZnPg==';

export default function AboutPage() {
  return (
    <div className="w-full">

      {/* Page header */}
      <div className="relative bg-foreground text-background overflow-hidden" style={{ paddingTop: '5rem', paddingBottom: '3.5rem' }}>
        <div className="absolute inset-0">
          <Image
            src="/images/taller-carpinteria.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-foreground/75" />
        </div>
        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <FadeIn>
            <p className="text-[9px] uppercase tracking-[0.18em] text-background/40 mb-3">
              Nuestra Esencia
            </p>
            <h1 className="font-heading font-light text-3xl md:text-5xl lg:text-6xl text-background leading-[1.05] max-w-2xl">
              Historia del Taller
              <br />
              <em className="italic">y Proceso Artesanal</em>
            </h1>
          </FadeIn>
        </div>
      </div>

      {/*  Historia */}
      <section className="py-10 md:py-14 bg-background border-b border-border">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <FadeIn>
                <h2 className="font-heading font-light text-xl md:text-2xl text-foreground">
                  Más de tres décadas entre virutas y maderas nobles
                </h2>
              </FadeIn>
              <FadeIn delay={80}>
                <p className="text-sm text-muted-foreground leading-[1.8]">
                  Fundado en 1996 por los maestros artesanos Francisco y Manuel,{' '}
                  <strong className="text-foreground font-medium">Carpintería Los Artesanos</strong>{' '}
                  nació de un sueño sencillo: preservar las técnicas clásicas de ebanistería y carpintería fina
                  en un mundo cada vez más dominado por la producción en serie y los materiales sintéticos.
                </p>
              </FadeIn>
              <FadeIn delay={140}>
                <p className="text-sm text-muted-foreground leading-[1.8]">
                  Lo que comenzó como un pequeño taller familiar en las afueras de Madrid se ha convertido en
                  un referente de calidad y personalización. Hoy seguimos trabajando en el mismo banco de
                  carpintero de roble que construimos el primer día, con cepillos y formones tradicionales
                  heredados junto a maquinaria moderna que optimiza el corte preciso.
                </p>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="text-sm text-muted-foreground leading-[1.8]">
                  Para nosotros, la madera no es un material inerte; es un organismo vivo que cuenta una
                  historia a través de sus anillos de crecimiento. Nuestro objetivo es continuar escribiendo
                  esa historia en cada hogar.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={100} direction="left" className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="/images/taller-carpinteria.png"
                  alt="Maestro carpintero trabajando en el banco de carpintería"
                  fill
                  placeholder="blur"
                  blurDataURL={blur}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/*  Valores */}
      <section className="py-10 md:py-14 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="mb-8 pb-6 border-b border-background/10">
              <p className="text-[9px] uppercase tracking-[0.18em] text-background/30 mb-2">Principios</p>
              <h2 className="font-heading font-light text-2xl md:text-3xl text-background">Valores Fundamentales</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {coreValues.map((value, i) => {
              const Icon = value.icon;
              return (
                <FadeIn key={i} delay={i * 80}>
                  <div className="flex flex-col gap-4">
                    <div className="w-10 h-10 bg-background/15 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-background" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-medium text-background mb-1.5">{value.title}</h3>
                      <p className="text-xs text-background/45 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="py-10 md:py-14 bg-secondary/50">
        <div className="container mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="mb-8 pb-6 border-b border-border">
              <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mb-2">El Arte de Crear</p>
              <h2 className="font-heading font-light text-2xl md:text-3xl text-foreground">Nuestro Proceso de Trabajo</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-9">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <FadeIn key={idx} delay={idx * 100}>
                  <div className="group bg-background p-5 flex flex-col gap-5 border border-border hover:border-primary/30 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center shrink-0">
                        <Icon className="h-4.5 w-4.5 text-primary-foreground" />
                      </div>
                      <span className="font-heading text-4xl font-light text-border leading-none select-none">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-medium text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
