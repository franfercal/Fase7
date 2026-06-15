import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';
import ContactForm from './ContactForm';

export const metadata = {
  title: 'Contacto',
  description:
    'Ponte en contacto con Carpintería Los Artesanos. Solicita presupuestos a medida para ebanistería y carpintería fina.',
};

const contactDetails = [
  { icon: MapPin, label: 'Dirección', value: 'Calle los artesanos, 42\n28004 Madrid, España' },
  { icon: Phone, label: 'Teléfono', value: '+34 912 345 678' },
  { icon: Mail, label: 'Email', value: 'contacto@carpinterialosartesanos.com' },
  { icon: Clock, label: 'Horario', value: 'Lun–Vie: 8:00 – 18:00\nSábados: 9:00 – 14:00' },
];

export default function ContactPage() {
  return (
    <div className="w-full">

      {/* Page header */}
      <div className="bg-foreground text-background" style={{ paddingTop: '5rem', paddingBottom: '3rem' }}>
        <div className="container mx-auto px-6 md:px-10">
          <FadeIn>
            <p className="text-[9px] uppercase tracking-[0.18em] text-background/35 mb-3">Hablemos</p>
            <h1 className="font-heading font-light text-3xl md:text-5xl lg:text-6xl text-background leading-[1.05] max-w-2xl">
              Comencemos a crear
              <br />
              <em className="italic">tu idea</em>
            </h1>
          </FadeIn>
        </div>
      </div>

      {/*  Layout  */}
      <div className="grid grid-cols-1 lg:grid-cols-12">

        {/* Info */}
        <div className="lg:col-span-4 bg-secondary/60 border-r border-border px-6 md:px-10 py-10 md:py-14">
          <FadeIn>
            <p className="text-sm text-muted-foreground leading-[1.8] mb-8">
              ¿Tienes en mente un mueble especial, una reforma o una restauración?
              Escríbenos o visítanos.
            </p>
          </FadeIn>

          <FadeIn delay={80}>
            <div className="space-y-6">
              {contactDetails.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.16em] font-medium text-muted-foreground mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          {/* Map placeholder */}
          <FadeIn delay={160}>
            <div className="mt-8 border border-border bg-background p-6 flex flex-col items-center justify-center text-center gap-3 aspect-video">
              <div className="w-9 h-9 bg-primary flex items-center justify-center">
                <MapPin className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="font-heading text-sm font-light text-foreground">Nuestro Taller en Madrid</p>
                <p className="text-xs text-muted-foreground mt-1">Fácil acceso · Zona de aparcamiento</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Formulario */}
        <div className="lg:col-span-8 bg-background px-6 md:px-12 py-10 md:py-14">
          <FadeIn delay={100} direction="left">
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
