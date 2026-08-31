// src/presentation/pages/WizardPage.tsx
import React from 'react';
import { WizardOrchestrator } from '@/components/Forms/MultiStep/MultiStepForm';
import { ApiSubmitWizardAdapter } from '@/infra/adapters/ApiSubmitWizardAdapter';

// Instanciamos el adaptador de infraestructura
const submitWizardService = new ApiSubmitWizardAdapter('https://api.tu-dominio.com');

export const WizardPage: React.FC = () => {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Registro Multi-Paso</h1>
      {/* Inyectamos la dependencia mediante Props (DIP - Dependency Inversion Principle) */}
      <WizardOrchestrator submitUseCase={submitWizardService} />
    </main>
  );
};