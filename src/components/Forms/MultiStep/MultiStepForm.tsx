import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  wizardSchema,
  type WizardValues,
  type SubmitWizardUseCase,
} from '@/domain/model/WizardForm';

import { useWizardState } from '@/hooks/useWizardState';
import { Step1 } from '@/components/StepsSpace/Step1/Step1';
import { Step2 } from '@/components/StepsSpace/Step2/Step2';

interface WizardProps {
  submitUseCase: SubmitWizardUseCase;
}

export const WizardOrchestrator: React.FC<WizardProps> = ({ submitUseCase }) => {
  const { currentStep, isFirstStep, isLastStep, nextStep, prevStep } = useWizardState(2);

  const methods = useForm<WizardValues>({
    resolver: zodResolver(wizardSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      documents: undefined,
    },
  });

  const handleNext = async () => {
    const fieldsToValidate = currentStep === 1 ? ['name', 'email'] : ['documents'];
    const isStepValid = await methods.trigger(fieldsToValidate as Array<keyof WizardValues>);

    if (isStepValid) {
      nextStep();
    }
  };

  const onSubmit = methods.handleSubmit(async (data) => {
    try {
      await submitUseCase.execute(data);
      methods.clearErrors('root');
      alert('Formulario completado con éxito');
    } catch {
      methods.setError('root', { message: 'Error en el envío del formulario' });
    }
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} noValidate>
        <h2>Paso {currentStep} de 2</h2>

        {currentStep === 1 && <Step1 />}
        {currentStep === 2 && <Step2 />}

        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
          {!isFirstStep && (
            <button type="button" onClick={prevStep}>
              Anterior
            </button>
          )}

          {!isLastStep ? (
            <button type="button" onClick={handleNext}>
              Siguiente
            </button>
          ) : (
            <button type="submit" disabled={methods.formState.isSubmitting}>
              Finalizar y Enviar
            </button>
          )}
        </div>

        {methods.formState.errors.root && (
          <p role="alert" style={{ color: 'red', marginTop: '1rem' }}>
            {methods.formState.errors.root.message}
          </p>
        )}
      </form>
    </FormProvider>
  );
};

