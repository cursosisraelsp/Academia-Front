import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './Icon';
import { FaSignOutAlt } from 'react-icons/fa';
import { FiLogOut } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa6";
import styles from './Icon.module.css';
const meta: Meta<typeof Icon> = {
  title: 'Componentes/Icon',
  component: Icon,
    parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: {
    icon: <FaArrowRight />,
    size: 24,
    color: 'black',
    wrapperIconStyle: styles.wrapperIcon,
  },
    argTypes: {
    icon: { control: 'object' },
    size: { control: 'number' },
    color: { control: 'color' },
    wrapperIconStyle: { control: 'text' },
  },
};