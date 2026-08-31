import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from '../../domain/schemas/login.schema';
import { authenticateUser } from '../../infra/adapters/authRepository';

interface UseLoginOptions {
  onSuccess?: (token: string) => void;
}

export const useLogin = ({ onSuccess }: UseLoginOptions = {}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Inicializamos react-hook-form tipado estrictamente con el dominio
  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleLogin = async (data: LoginFormData): Promise<void> => {
    try {
      setIsLoading(true);
      setErrorMessage(null);

      // Invocamos al adaptador secundario (Infraestructura)
      const token = await authenticateUser(data);
      
      onSuccess?.(token);
    } catch (error) {
      setErrorMessage('Error de autenticación. Por favor, verifica tus credenciales.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    methods,
    isLoading,
    errorMessage,
    handleLogin,
  };
};