// src/infra/repositories/api-space.repository.ts
import { SpaceRepository } from "@/application/useCases/createSpace.useCase";
import { CreateSpacePayload } from "@/domain/schemas/createSpace.schema";

export class ApiSpaceRepository implements SpaceRepository {
  async saveSpace(payload: CreateSpacePayload): Promise<void> {
    const formData = new FormData();

    // 1. Añadimos las propiedades de texto al payload multipart
    formData.append("name", payload.name);
    formData.append("category", payload.category);

    // 2. Adjuntamos los archivos binarios del Paso 2 de forma segura
    if (payload.documents && payload.documents.length > 0) {
      Array.from(payload.documents).forEach((file) => {
        formData.append("documents", file);
      });
    }

    // 3. Ejecución de la petición HTTP hacia el backend
    const response = await fetch("/api/spaces", {
      method: "POST",
      body: formData, 
      // Importante: Al usar FormData, omitimos el encabezado 'Content-Type' 
      // para permitir que el navegador calcule el boundary automáticamente.
    });

    if (!response.ok) {
      throw new Error(`Error en el servidor: ${response.statusText}`);
    }
  }
}