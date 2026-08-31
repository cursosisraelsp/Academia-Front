// src/application/use-cases/create-space.use-case.ts
import { CreateSpacePayload } from "@/domain/schemas/createSpace.schema";

// Contrato de infraestructura abstracto (Puerto)
export interface SpaceRepository {
  saveSpace(payload: CreateSpacePayload): Promise<void>;
}

// Caso de uso que encapsula la lógica de negocio del registro
export class CreateSpaceUseCase {
  constructor(private spaceRepository: SpaceRepository) {}

  async execute(payload: CreateSpacePayload): Promise<void> {
    // Aquí puedes añadir reglas de negocio adicionales antes de persistir
    await this.spaceRepository.saveSpace(payload);
  }
}