import { z } from "zod";

// 1. Definimos el contrato de datos global del formulario
export const createSpaceSchema = z.object({
  // Paso 1: Dos strings de texto
  name: z.string().min(2, "El nombre es obligatorio y debe tener al menos 2 caracteres."),
  category: z.string().min(1, "Debe seleccionar o introducir una categoría."),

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

export type CreateSpaceFormValues = z.infer<typeof createSpaceSchema>;


// 2. Sub-esquemas derivados para la validación independiente en cada ruta (SOLID - OCP)
export const step1Schema = createSpaceSchema.pick({ name: true, category: true });
export const step2Schema = createSpaceSchema.pick({ documents: true });

export type Step1Values = z.infer<typeof step1Schema>;
export type Step2Values = z.infer<typeof step2Schema>;
export type CreateSpacePayload = Step1Values & Step2Values;