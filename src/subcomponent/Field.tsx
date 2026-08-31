import { useFormContext, FieldValues, Path } from 'react-hook-form';

// 2. Subcomponente: Campo de entrada tipado con Path<T>
interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type?: 'text' | 'email' | 'password';
}

export const Field = <T extends FieldValues>({ name, label, type = 'text' }: FormFieldProps<T>) => {
  const { register, formState: { errors } } = useFormContext<T>();
  
  // Extraemos de forma segura el mensaje de error tipado
  const errorMessage = errors[name]?.message as string | undefined;

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        {...register(name)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
      />
      {errorMessage && (
        <span className="text-sm text-red-600 mt-1 block">{errorMessage}</span>
      )}
    </div>
  );
};