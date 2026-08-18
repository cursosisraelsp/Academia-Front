import type { Meta, StoryObj } from '@storybook/react';
import { SidebarDos } from './Sidebar.dos';
import { LuUser, LuBookOpen, LuUsers } from "react-icons/lu";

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
      { label: 'Mi Espacio', href: '/dashboard' ,icon:  <LuUser size={20} />},
      { label: 'Espacios de Estudio', href: '/study-spaces',icon: <LuBookOpen size={20} /> },
      { label: 'Espacios compartidos conmigo', href: '/shared-spaces', icon: < LuUsers size={20}/>},
    ],
  },

  argTypes: {
    isOpen: { control: 'boolean' },
    onToggle: { action: 'toggled' },
  },
};
