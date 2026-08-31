import React from 'react';
import { useLogin } from '../../application/useCases/useLogin';
import { Form } from './Form';
import { LoginFormData } from '../../domain/schemas/login.schema';

interface LoginFormProps {
  onSuccess?: (token: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const { methods, isLoading, errorMessage, handleLogin } = useLogin({ onSuccess });

  return (
    <Form<LoginFormData>
      methods={methods}
      onSubmit={handleLogin}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md border border-gray-100"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800">Iniciar Sesión</h2>

      {errorMessage && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-100 rounded-md border border-red-200">
          {errorMessage}
        </div>
      )}

      {/* TypeScript validará estrictamente que 'email' y 'password' existan en LoginFormData */}
      <Form.Field<LoginFormData> name="email" label="Correo Electrónico" type="email" />
      <Form.Field<LoginFormData> name="password" label="Contraseña" type="password" />

      <Form.Submit loadingText="Iniciando sesión..." disabled={isLoading}>
        Entrar
      </Form.Submit>
    </Form>
  );
};