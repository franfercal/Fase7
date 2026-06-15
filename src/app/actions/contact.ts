'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string()
    .min(3, { message: 'El nombre debe tener al menos 3 caracteres.' })
    .max(100, { message: 'Nnombre demasiado largo.' }),
  email: z.string()
    .email({ message: 'Formato de correo electrónico inválido.' }),
  message: z.string()
    .min(10, { message: 'El mensaje debe tener al menos 10 caracteres.' })
    .max(1000, { message: 'El mensaje no puede superar los 1000 caracteres.' }),
});

export interface ContactState {
  success?: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  message?: string;
}

export async function submitContactForm(prevState: ContactState, formData: FormData): Promise<ContactState> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const rawName = formData.get('name') as string;
  const rawEmail = formData.get('email') as string;
  const rawMessage = formData.get('message') as string;

  const parsed = contactSchema.safeParse({
    name: rawName,
    email: rawEmail,
    message: rawMessage,
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      errors: {
        name: fieldErrors.name,
        email: fieldErrors.email,
        message: fieldErrors.message,
      },
      message: 'Revisa los campos señalados.',
    };
  }

  // Log server
  console.log('Mensaje recibido con éxito:', parsed.data);

  return {
    success: true,
    message: `¡Gracias, ${parsed.data.name}! Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo en breve.`,
  };
}
