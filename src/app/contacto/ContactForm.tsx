'use client';

import React, { useActionState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Loader2, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitContactForm, ContactState } from '@/app/actions/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const initialState: ContactState = {
  success: undefined,
  errors: {},
  message: '',
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3D2B1F', '#C9A96E', '#F5ECD7', '#9E8060'],
      });
      formRef.current?.reset();
    }
  }, [state.success, state.message]);

  return (
    <div className="w-full">
      {/* Status message */}
      {state.message && (
        <div
          className={`flex items-start gap-3 p-5 mb-8 text-sm border-l-2 ${state.success
              ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
              : 'bg-red-50 border-destructive text-destructive'
            }`}
        >
          {state.success ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-medium text-[11px] uppercase tracking-widest mb-0.5">
              {state.success ? 'Enviado correctamente' : 'Error'}
            </p>
            <p className="text-xs leading-relaxed">{state.message}</p>
          </div>
        </div>
      )}

      <form ref={formRef} action={formAction} className="space-y-8">
        {/* Name */}
        <div className="space-y-2">
          <Label
            htmlFor="name"
            className="text-[9px] uppercase tracking-[0.18em] font-medium text-foreground"
          >
            Nombre
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Juan Pérez"
            disabled={isPending}
            className={`border-0 border-b rounded-none bg-transparent px-0 h-11 text-sm focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 transition-colors duration-200 ${state.errors?.name
                ? 'border-destructive'
                : 'border-border focus-visible:border-foreground'
              }`}
          />
          {state.errors?.name && (
            <p className="text-[11px] text-destructive flex items-center gap-1.5">
              <AlertCircle className="h-3 w-3" />
              {state.errors.name[0]}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-[9px] uppercase tracking-[0.18em] font-medium text-foreground"
          >
            Correo Electrónico
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="juan@ejemplo.com"
            disabled={isPending}
            className={`border-0 border-b rounded-none bg-transparent px-0 h-11 text-sm focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 transition-colors duration-200 ${state.errors?.email
                ? 'border-destructive'
                : 'border-border focus-visible:border-foreground'
              }`}
          />
          {state.errors?.email && (
            <p className="text-[11px] text-destructive flex items-center gap-1.5">
              <AlertCircle className="h-3 w-3" />
              {state.errors.email[0]}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label
            htmlFor="message"
            className="text-[9px] uppercase tracking-[0.18em] font-medium text-foreground"
          >
            Mensaje / Idea de Proyecto
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Me gustaría solicitar una mesa de comedor a medida de madera de roble rústico..."
            disabled={isPending}
            className={`border-0 border-b rounded-none bg-transparent px-0 text-sm focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 resize-none transition-colors duration-200 ${state.errors?.message
                ? 'border-destructive'
                : 'border-border focus-visible:border-foreground'
              }`}
          />
          {state.errors?.message && (
            <p className="text-[11px] text-destructive flex items-center gap-1.5">
              <AlertCircle className="h-3 w-3" />
              {state.errors.message[0]}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isPending}
          className="group w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-12 text-[10px] uppercase tracking-[0.16em] font-medium transition-colors duration-200"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2.5 h-3.5 w-3.5 animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              <Send className="mr-2.5 h-3.5 w-3.5 transition-transform group-hover:-rotate-12" />
              Enviar Consulta
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
