import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar } from './Sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'Navegación/Sidebar',
  component: Sidebar,
  parameters: {
    //layout: 'fullscreen',
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  args: {
    defaultOpen: false,
    items: [
      { label: 'Mi Espacio', href: '/dashboard' },
      { label: 'Espacios de Estudio', href: '/study-spaces' },
      { label: 'Espacios compartidos conmigo', href: '/shared-spaces' },
    ],
  },
};