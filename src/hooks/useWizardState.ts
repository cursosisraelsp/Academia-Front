// application/useWizardState.ts
import { useState } from 'react';

export const useWizardState = (totalSteps: number) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  const goToStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) setCurrentStep(step);
  };

  return {
    currentStep,
    isFirstStep: currentStep === 1,
    isLastStep: currentStep === totalSteps,
    nextStep,
    prevStep,
    goToStep,
  };
};

