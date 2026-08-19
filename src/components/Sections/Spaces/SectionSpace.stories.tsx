import type { Meta, StoryObj } from '@storybook/react';
import { SectionSpacePaso } from './SectionSpacePaso';

const meta: Meta<typeof SectionSpacePaso> = {
    title: 'Secciones/Spaces/SectionSpacePaso',
    component: SectionSpacePaso,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SectionSpacePaso>;

export const Default: Story = {
    args: {},
    argTypes: {},
};