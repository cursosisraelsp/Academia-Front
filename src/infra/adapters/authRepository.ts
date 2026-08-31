import { LoginFormData } from '@/domain/schemas/login.schema';

export const authenticateUser = async (data: LoginFormData): Promise<string> => {
  // Simulamos una llamada HTTP real
  await new Promise((resolve) => setTimeout(resolve, 600));
  return 'mock-jwt-token-clean-architecture-789';
};