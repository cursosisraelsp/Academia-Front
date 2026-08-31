// src/presentation/components/Step1.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent, expect } from "@storybook/test";
import { Step1 } from "./Step1.CreateSpace";
import { useFormStore } from "@/infra/persistence/form.store";

const meta: Meta<typeof Step1> = {
  title: "Modules/CreateSpace/Step1",
  component: Step1,
  decorators: [
    (Story) => {
      useFormStore.setState({ data: {} });
      return (
        <div style={{ width: "400px", padding: "20px", border: "1px solid #2538a5", borderRadius: "8px" }}>
          <Story />
        </div>
      );
    },
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Step1>;

export const Default: Story = {};

export const ShowsValidationErrorsOnSubmit: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submitButton = canvas.getByRole("button", { name: /siguiente/i });

    await userEvent.click(submitButton);

    const errorMessage = await canvas.findByText(/el nombre es obligatorio/i);
    expect(errorMessage).toBeInTheDocument();
  },
};

/*

// src/components/Forms/CreateSpace/Step1.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent, expect } from "@storybook/test";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { Step1 } from "./Step1.CreateSpace";
import { useFormStore } from "@/infra/persistence/form.store";

const meta: Meta<typeof Step1> = {
  title: "Modules/CreateSpace/Step1",
  component: Step1,
  decorators: [
    (Story) => {
      // Limpiamos el store global antes de cada test para asegurar idempotencia
      useFormStore.setState({ data: {} });
      return (
        <MemoryRouter initialEntries={["/step1"]}>
          <Routes>
            <Route path="/step1" element={<Story />} />
            <Route
              path="/step2"
              element={<div data-testid="step-2-mock">Paso 2 Cargado Correctamente</div>}
            />
          </Routes>
        </MemoryRouter>
      );
    },
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Step1>;

/**
 * 1. Estado Inicial (Campos Vacíos)
 * Representa el punto de entrada para un usuario nuevo.
 */
//export const Default: Story = {};

/**
 * 2. Escenario de Interacción y Navegación (Play Function)
 * Simula al usuario rellenando el formulario y validando que redirige al Paso 2.
 */
/*
export const SuccessfulSubmissionAndNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1. Localizamos los elementos interactivos (asegúrate de que tus inputs usen roles o data-testid)
    const nameInput = canvas.getByRole("textbox", { name: /nombre/i }); 
    const nextButton = canvas.getByRole("button", { name: /siguiente|continuar/i });

    // 2. Simulamos la entrada de texto por parte del usuario
    await userEvent.type(nameInput, "Mi Espacio de Trabajo Innovador");

    // 3. Simulamos el clic en el botón de avanzar
    await userEvent.click(nextButton);

    // 4. Validamos asíncronamente que el router cambió de vista mostrando el mock del Paso 2
    const step2Element = await canvas.findByTestId("step-2-mock");
    await expect(step2Element).toBeInTheDocument();
  },
};
*/