import type { Meta, StoryObj } from '@storybook/react';
import { SidebarDos } from './Sidebar.dos';

const meta: Meta<typeof SidebarDos> = {
  title: 'Navegación/SidebarDos',
  component: SidebarDos,
  parameters: {
    //layout: 'fullscreen',
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SidebarDos>;

export const Default: Story = {
  args: {
    isOpen: false,
    items: [
      { label: 'Mi Espacio', href: '/dashboard' },
      { label: 'Espacios de Estudio', href: '/study-spaces' },
      { label: 'Espacios compartidos conmigo', href: '/shared-spaces' },
    ],
  },

  argTypes: {
    isOpen: { control: 'boolean' },
    onToggle: { action: 'toggled' },
  },
};
