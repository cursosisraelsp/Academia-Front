import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect, fn } from '@storybook/test';
import { WizardOrchestrator } from './MultiStepForm';
import type { SubmitWizardUseCase } from '@/domain/model/WizardForm';

const createSubmitMock = (result: 'success' | 'error'): SubmitWizardUseCase => ({
  execute: fn().mockImplementation(async () => {
    if (result === 'success') {
      return { success: true };
    }

    throw new Error('Internal Server Error');
  }),
});

const meta: Meta<typeof WizardOrchestrator> = {
  title: 'Wizard/WizardOrchestrator',
  component: WizardOrchestrator,
  args: {
    submitUseCase: createSubmitMock('success'),
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof WizardOrchestrator>;

const fillStep1Data = async (canvas: ReturnType<typeof within>) => {
  await userEvent.type(canvas.getByLabelText(/nombre/i), 'Juan Pérez');
  await userEvent.type(canvas.getByLabelText(/email/i), 'juan@example.com');
};

const goToStep2 = async (canvas: ReturnType<typeof within>) => {
  await userEvent.click(canvas.getByRole('button', { name: /siguiente/i }));
  expect(await canvas.findByText(/paso 2 de 2/i)).toBeInTheDocument();
};

const uploadDocument = async (canvas: ReturnType<typeof within>) => {
  const fileInput = canvas.getByTestId('file-input');
  const file = new File(['dummy content'], 'documento.pdf', { type: 'application/pdf' });

  await userEvent.upload(fileInput, file);
  expect(fileInput).toHaveProperty('files');
};

export const Default: Story = {};

export const CompleteWizardFlowSuccess: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await fillStep1Data(canvas);
    await goToStep2(canvas);
    await uploadDocument(canvas);

    await userEvent.click(canvas.getByRole('button', { name: /finalizar y enviar/i }));

    expect(args.submitUseCase.execute).toHaveBeenCalledTimes(1);
    expect(args.submitUseCase.execute).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Juan Pérez',
        email: 'juan@example.com',
      })
    );
  },
};

export const BlockedByValidationInStep1: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: /siguiente/i }));

    expect(canvas.getByText(/paso 1 de 2/i)).toBeInTheDocument();
    expect(canvas.getByText(/el nombre es obligatorio/i)).toBeInTheDocument();
  },
};

export const CanNavigateBackAndKeepData: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await fillStep1Data(canvas);
    await userEvent.click(canvas.getByRole('button', { name: /siguiente/i }));

    const prevButton = await canvas.findByRole('button', { name: /anterior/i });
    await userEvent.click(prevButton);

    expect(canvas.getByText(/paso 1 de 2/i)).toBeInTheDocument();
    expect(canvas.getByLabelText(/nombre/i)).toHaveValue('Juan Pérez');
  },
};

export const HandlesSubmissionError: Story = {
  args: {
    submitUseCase: createSubmitMock('error'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await fillStep1Data(canvas);
    await userEvent.click(canvas.getByRole('button', { name: /siguiente/i }));

    await uploadDocument(canvas);
    await userEvent.click(canvas.getByRole('button', { name: /finalizar y enviar/i }));

    const rootError = await canvas.findByText('Error en el envío del formulario');
    expect(rootError).toBeInTheDocument();
  },
};