import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';
import { getProjects } from '@/data/projects';

export const revalidate = 60;

export const metadata = {
  title: 'Galería de Proyectos',
  description:
    'Explora la galería de trabajos de Carpintería Los Artesanos',
};

const blurPlaceholder =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2QyYjQ4YyIvPjwvc3ZnPg==';

export default async function ProjectsGalleryPage() {
  const projectList = await getProjects();

  return (
    <div className="w-full">

      {/* Page header*/}
      {projectList[0] && (
        <div className="relative bg-foreground text-background overflow-hidden" style={{ paddingTop: '5rem', paddingBottom: '3rem' }}>
          <div className="absolute inset-0">
            <Image
              src={projectList[0].image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-foreground/72" />
          </div>
          <div className="container mx-auto px-6 md:px-10 relative z-10">
            <FadeIn>
              <p className="text-[9px] uppercase tracking-[0.18em] text-background/40 mb-3">Nuestras Creaciones</p>
              <h1 className="font-heading font-light text-3xl md:text-5xl lg:text-6xl text-background leading-[1.05] max-w-2xl">
                Galería de
                <br />
                <em className="italic">Trabajos Realizados</em>
              </h1>
            </FadeIn>
          </div>
        </div>
      )}

      {/* Gallery */}
      <section className="py-10 md:py-14 bg-background">
        <div className="container mx-auto px-6 md:px-10">

          {/* Featured first project */}
          {projectList[0] && (
            <FadeIn className="mb-8 md:mb-10">
              <Link href={`/proyectos/${projectList[0].slug}`} className="group relative block w-full overflow-hidden">
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-muted">
                  <Image
                    src={projectList[0].image}
                    alt={projectList[0].title}
                    fill
                    placeholder="blur"
                    blurDataURL={blurPlaceholder}
                    sizes="100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/15 transition-colors duration-500" />
                  <div className="absolute top-5 left-5">
                    <span className="text-[8px] uppercase tracking-[0.18em] px-3 py-1.5 bg-background/90 text-foreground backdrop-blur-sm font-medium">
                      {projectList[0].category}
                    </span>
                  </div>
                  <div className="absolute bottom-5 right-5 flex items-center gap-2 bg-background text-foreground text-[9px] uppercase tracking-[0.15em] font-medium px-4 py-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Ver Proyecto <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-heading text-xl md:text-2xl font-light text-foreground group-hover:text-primary transition-colors duration-200">
                      {projectList[0].title}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground max-w-xl leading-relaxed">
                      {projectList[0].summary}
                    </p>
                  </div>
                  <div className="shrink-0 flex flex-wrap gap-1.5 justify-end max-w-[200px] mt-1">
                    {projectList[0].materials.slice(0, 2).map((m, i) => (
                      <span key={i} className="text-[8px] uppercase tracking-wider px-2.5 py-1 border border-border text-muted-foreground">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </FadeIn>
          )}

          <div className="border-t border-border mb-8 md:mb-10" />

          {/* Remaining*/}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {projectList.slice(1).map((project, i) => (
              <FadeIn key={project.slug} delay={i * 80}>
                <Link href={`/proyectos/${project.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted mb-3">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      placeholder="blur"
                      blurDataURL={blurPlaceholder}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/15 transition-colors duration-500" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[8px] uppercase tracking-[0.16em] px-2 py-1 bg-background/90 text-foreground backdrop-blur-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] font-medium text-background bg-foreground px-3 py-1.5">
                        Ver Detalles <ArrowRight className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-light text-foreground group-hover:text-primary transition-colors duration-200 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{project.summary}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.materials.slice(0, 2).map((m, i) => (
                      <span key={i} className="text-[8px] uppercase tracking-wider px-2 py-0.5 border border-border text-muted-foreground">
                        {m}
                      </span>
                    ))}
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
