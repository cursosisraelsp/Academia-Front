// src/presentation/components/Step2.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent, expect } from "@storybook/test";
import { Step2 } from "./Step2.CreateSpace";
import { useFormStore } from "@/infra/persistence/form.store";

const meta: Meta<typeof Step2> = {
  title: "Modules/CreateSpace/Step2",
  component: Step2,
  decorators: [
    (Story) => {
      useFormStore.setState({ data: {} });
      return (
        <div style={{ width: "500px", padding: "20px", border: "1px solid #d13d3d", borderRadius: "8px" }}>
          <Story />
        </div>
      );
    },
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Step2>;

export const Default: Story = {};

export const ShowsValidationErrorWhenNoFiles: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submitButton = canvas.getByRole("button", { name: /finalizar/i });

    await userEvent.click(submitButton);

    const errorMessage = await canvas.findByText(/debe adjuntar al menos un archivo/i);
    expect(errorMessage).toBeInTheDocument();
  },
};

export const SuccessfulFileUpload: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fileInput = canvas.getByTestId("file-input");
    const submitButton = canvas.getByRole("button", { name: /finalizar/i });

    const mockFile = new File(["dummy content"], "manual.pdf", { type: "application/pdf" });

    await userEvent.upload(fileInput, mockFile);
    await userEvent.click(submitButton);

    const storeData = useFormStore.getState().data;
    expect(storeData.documents).toBeDefined();
  },
};

/*

// src/presentation/components/Step2.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent, expect } from "@storybook/test";
import { MemoryRouter } from "react-router-dom";
import { Step2 } from "./Step2.CreateSpace";
import { useFormStore } from "@/infra/persistence/form.store";

const meta: Meta<typeof Step2> = {
  title: "Modules/CreateSpace/Step2",
  component: Step2,
  decorators: [
    (Story) => {
      // Limpiamos el estado del store de infraestructura antes de cada historia
      useFormStore.setState({ data: {} });
      return (
        <MemoryRouter>
          <div style={{ width: "400px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <Story />
          </div>
        </MemoryRouter>
      );
    },
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Step2>;

export const Default: Story = {};

/**
 * Escenario: Validación de Dominio (Zod)
 * Verificamos que el sistema impida el envío si no hay archivos cargados.
 */
/*
export const ShowsValidationErrorWhenNoFiles: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submitButton = canvas.getByRole("button", { name: /finalizar/i });

    // Acción: Intentar enviar formulario vacío
    await userEvent.click(submitButton);

    // Aserción: El mensaje de error de Zod debe aparecer
    const errorMessage = await canvas.findByText(/debe adjuntar al menos un archivo/i); 
    expect(errorMessage).toBeInTheDocument();
  },
};

/**
 * Escenario: Carga Exitosa de Archivos
 * Simulamos la carga de un archivo binario y validamos el flujo.
 */
/*
export const SuccessfulFileUpload: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    
    // Necesitamos que el input tenga data-testid="file-input"
    const fileInput = canvas.getByTestId("file-input");
    const submitButton = canvas.getByRole("button", { name: /finalizar/i });

    // Simulamos un archivo real en memoria
    const mockFile = new File(["dummy content"], "manual.pdf", { type: "application/pdf" });

    // Acción: Carga y envío
    await userEvent.upload(fileInput, mockFile);
    await userEvent.click(submitButton);

    // Aserción: Verificamos que el store de infraestructura contenga los datos actualizados
    const storeData = useFormStore.getState().data;
    expect(storeData.documents).toBeDefined();
    // Aquí podrías validar más propiedades dependiendo de tu implementación de useFormStore
  },
};


*/