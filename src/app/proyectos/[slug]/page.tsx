import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Ruler, Package } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';
import { getProjects, getProjectBySlug } from '@/data/projects';

const blurPlaceholder =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2QyYjQ4YyIvPjwvc3ZnPg==';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projectList = await getProjects();
  return projectList.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
      description: 'El proyecto solicitado no existe en el catálogo de Carpintería Los Artesanos.',
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Carpintería Los Artesanos`,
      description: project.summary,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div className="w-full">

      {/*Full-width hero*/}
      <div className="relative w-full h-[55vh] md:h-[65vh] min-h-[360px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          placeholder="blur"
          blurDataURL={blurPlaceholder}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        <div className="absolute top-0 left-0 right-0 pt-20 px-6 md:px-10">
          <span className="text-[8px] uppercase tracking-[0.18em] px-3 py-1.5 bg-background/80 text-foreground backdrop-blur-sm font-medium">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content*/}
      <div className="bg-background">
        <div className="container mx-auto px-6 md:px-10 pb-14">
          <div className="py-5 border-b border-border mb-8">
            <Link
              href="/proyectos"
              className="group inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
              Galería
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
            <div className="lg:col-span-7">
              <FadeIn>
                <h1 className="font-heading font-light text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.07] mb-6">
                  {project.title}
                </h1>
              </FadeIn>
              <FadeIn delay={80}>
                <div className="border-t border-border pt-6">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground mb-4">
                    Descripción del Proyecto
                  </p>
                  <p className="text-sm text-muted-foreground leading-[1.9] whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <FadeIn delay={140} direction="left">
                <div className="bg-secondary/50 border border-border p-6">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mb-5">Ficha Técnica</p>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-primary flex items-center justify-center shrink-0">
                        <Ruler className="h-3.5 w-3.5 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground mb-1">Dimensiones</p>
                        <p className="text-sm text-foreground">{project.dimensions}</p>
                      </div>
                    </div>
                    <div className="border-t border-border" />
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-primary flex items-center justify-center shrink-0">
                        <Package className="h-3.5 w-3.5 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground mb-2.5">Materiales Empleados</p>
                        <ul className="space-y-1.5">
                          {project.materials.map((material, idx) => (
                            <li key={idx} className="flex items-center gap-2.5 text-xs text-muted-foreground">
                              <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                              {material}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/*CTA*/}
                <div className="bg-foreground text-background p-6 space-y-4">
                  <h4 className="font-heading text-lg font-light text-background">¿Te gusta este proyecto?</h4>
                  <p className="text-xs text-background/50 leading-relaxed">
                    Podemos fabricar una pieza similar adaptada a las medidas de tu espacio.
                    Solicita un presupuesto sin compromiso.
                  </p>
                  <Link
                    href="/contacto"
                    className="group inline-flex items-center gap-2 bg-background text-foreground text-[10px] uppercase tracking-[0.14em] font-medium px-5 py-2.5 hover:bg-background/90 transition-colors duration-200 w-full justify-center"
                  >
                    Consultar Proyecto
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
