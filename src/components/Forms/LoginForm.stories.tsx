import type { Meta, StoryObj } from '@storybook/react';
import { LoginForm } from './LoginForm';

const meta: Meta<typeof LoginForm> = {
  title: 'components/Forms/LoginForm',
  component: LoginForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof LoginForm>;


// 1. Estado por defecto (Vacío)
export const Default: Story = {
  args: {
    onSuccess: (token) => console.log('Login exitoso:', token),
  },
};

// 2. Simulando una interacción (Solo visual)
// Aquí puedes ver el formulario tal cual se vería al cargar
export const LoadingState: Story = {
  args: {
    // Nota: Como 'LoginForm' usa el hook 'useLogin', 
    // puedes ver el estado visual simplemente forzando la carga en el hook si lo necesitaras
    onSuccess: (token) => console.log('Login exitoso:', token),
  },
};