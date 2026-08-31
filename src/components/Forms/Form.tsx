import { UseFormReturn, FormProvider, FieldValues } from 'react-hook-form';
import { Field } from '@/subcomponent/Field';
import { Submit } from '@/subcomponent/Submit';
interface FormProps<T extends FieldValues> {
  methods: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  className?: string;
}

// 1. Componente Padre Principal
export const Form = <T extends FieldValues>({
  methods,
  onSubmit,
  children,
  className = '',
}: FormProps<T>) => {
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className={className}>
        {children}
      </form>
    </FormProvider>
  );
};


// Acoplamos los subcomponentes al padre
Form.Field = Field;
Form.Submit = Submit;