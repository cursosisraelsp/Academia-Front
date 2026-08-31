// domain/models/WizardForm.ts
import { z } from 'zod';

export const step1Schema = z.object({
  name: z.string().min(2, 'El nombre es obligatorio'),
  email: z.email('Correo inválido'),
});

// Opción Recomendada: Uso directo de 'message' o la firma correcta de Zod
export const step2Schema = z.object({
 // Paso 2: Gestión de archivos (validando que exista al menos uno)
  documents: z
    .custom<FileList>((val) => val instanceof FileList && val.length > 0, {
      message: "Debe adjuntar al menos un archivo.",
    })
    .refine(
      (files) => Array.from(files).every((file) => file.size <= 5 * 1024 * 1024),
      "Cada archivo debe pesar menos de 5MB."
    ),
});

// Esquema de validación completo
export const wizardSchema = step1Schema.merge(step2Schema);

// Extracción de tipos de TypeScript (Tipado estático estricto)
export type Step1Values = z.infer<typeof step1Schema>;
export type Step2Values = z.infer<typeof step2Schema>;
export type WizardValues = z.infer<typeof wizardSchema>;

// domain/ports/SubmitWizardUseCase.ts
export interface SubmitWizardUseCase {
  execute(data: WizardValues): Promise<void>;
}