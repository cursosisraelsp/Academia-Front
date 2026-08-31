import { useFormContext } from 'react-hook-form';

// 3. Subcomponente: Botón de envío con estado de carga nativo
interface FormSubmitProps {
  children: React.ReactNode;
  loadingText?: string;
  disabled?: boolean;
}

export const Submit = ({ children, loadingText = 'Cargando...', disabled }: FormSubmitProps) => {
  const { formState: { isSubmitting } } = useFormContext();
  const isDisabled = disabled || isSubmitting;

  return (
    <button
      type="submit"
      disabled={isDisabled}
      className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
    >
      {isSubmitting ? loadingText : children}
    </button>
  );
};