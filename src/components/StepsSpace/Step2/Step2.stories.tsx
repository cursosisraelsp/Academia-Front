// src/presentation/components/Step2.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent, expect } from "@storybook/test";
import { useForm, FormProvider } from "react-hook-form";
import { Step2 } from "./Step2";
import { WizardValues } from "@/domain/model/WizardForm";

// Decorador para proveer el contexto del formulario sin loops
const FormWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm<WizardValues>();

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(() => {})} noValidate>
        <div style={{ width: "500px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
          {children}
          <button type="submit" data-testid="submit-btn" style={{ marginTop: "16px" }}>
            Finalizar
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

const meta: Meta<typeof Step2> = {
  title: "Wizard/Step2",
  component: Step2,
  decorators: [
    (Story) => (
      <FormWrapper>
        <Story />
      </FormWrapper>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Step2>;

export const Default: Story = {};

export const SuccessfulFileUpload: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fileInput = canvas.getByTestId("file-input") as HTMLInputElement;

    const mockFile = new File(["dummy content"], "manual.pdf", { type: "application/pdf" });

    // Cargar archivo vía interactividad de Storybook
    await userEvent.upload(fileInput, mockFile);

    // Assert directo sobre el estado del elemento HTML
    expect(fileInput.files).not.toBeNull();
    expect(fileInput.files?.length).toBe(1);
    expect(fileInput.files?.[0].name).toBe("manual.pdf");
  },
};

// Historia que testea la validación de error
export const ShowsValidationErrorWhenNoFiles: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1. Localizamos el botón por testid único para evitar ambigüedades
    const submitButton = canvas.getByTestId("submit-btn");

    // 2. Intentamos enviar el formulario estando vacío
    await userEvent.click(submitButton);

    // 3. React Hook Form ejecutará la regla { required: "..." } del register
    const errorMessage = await canvas.findByText("Debe adjuntar al menos un archivo");
    
    // 4. Afirmación del test
    expect(errorMessage).toBeInTheDocument();
  },
};