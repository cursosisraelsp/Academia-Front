// presentation/components/Steps/Step1BasicInfo.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { Step1 } from './Step1';
import { WizardValues } from '@/domain/model/WizardForm';

const meta: Meta<typeof Step1> = {
  title: 'Wizard/Step1BasicInfo',
  component: Step1,
};

export default meta;
type Story = StoryObj<typeof Step1>;

// Decorador desacoplado para reutilizar
const FormWrapper = ({ children, setFormErrors = false }: { children: React.ReactNode, setFormErrors?: boolean }) => {
  const methods = useForm<WizardValues>({
    defaultValues: { name: '', email: '' },
  });

  useEffect(() => {
    if (setFormErrors) {
      methods.setError('name', { type: 'manual', message: 'El nombre es obligatorio' });
      methods.setError('email', { type: 'manual', message: 'El email no es válido' });
    }
  }, [setFormErrors, methods]); // 💡 Se ejecuta solo al montarse la historia

  return <FormProvider {...methods}>{children}</FormProvider>;
};

export const Default: Story = {
  decorators: [
    (Story) => (
      <FormWrapper>
        <Story />
      </FormWrapper>
    ),
  ],
};

export const WithErrors: Story = {
  decorators: [
    (Story) => (
      <FormWrapper setFormErrors={true}>
        <Story />
      </FormWrapper>
    ),
  ],
};