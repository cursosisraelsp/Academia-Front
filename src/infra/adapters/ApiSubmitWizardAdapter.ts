// src/infrastructure/adapters/ApiSubmitWizardAdapter.ts
import { SubmitWizardUseCase, WizardValues } from '@/domain/model/WizardForm';


export class ApiSubmitWizardAdapter implements SubmitWizardUseCase {
  constructor(private readonly apiUrl: string) {}

  async execute(data: WizardValues): Promise<void> {
    const response = await fetch(`${this.apiUrl}/api/v1/wizard-submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Falló el envío de los datos del formulario multi-paso');
    }
  }
}