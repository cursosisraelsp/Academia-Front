// src/presentation/pages/CreateSpacePage.tsx
import { useState } from "react";
import { Step1 } from "@/components/Forms/CreateSpace/Step1.CreateSpace";
import { Step2 } from "@/components/Forms/CreateSpace/Step2.CreateSpace";
import { useFormStore2 } from "@/infra/persistence/form.store";
import { CreateSpaceUseCase } from "@/application/useCases/createSpace.useCase";
import { ApiSpaceRepository } from "@/infra/repositories/apiSpace.repository";

// Instanciamos el repositorio y el caso de uso (Inyección de Dependencias manual o mediante contenedor)
const spaceRepository = new ApiSpaceRepository();
const createSpaceUseCase = new CreateSpaceUseCase(spaceRepository);

export const CreateSpacePage = () => {
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const { data, updateData, clearStore } = useFormStore2();

  const handleStep1Submit = (values: any) => {
    updateData(values); // Guardamos de forma persistente en infraestructura
    setCurrentStep(2);  // Navegamos al siguiente paso mediante estado controlado
  };

  const handleStep2Submit = async (values: any) => {
    updateData(values);
    
    // Obtenemos el payload consolidado de todo el wizard
    const finalPayload = { ...useFormStore2.getState().data, ...values };

    try {
      // Ejecutamos el caso de uso de la capa de aplicación
      await createSpaceUseCase.execute(finalPayload as any);
      alert("¡Espacio creado con éxito!");
      clearStore();
    } catch (error) {
      console.error("Error al registrar el espacio", error);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      {currentStep === 1 && (
        <Step1 onNext={handleStep1Submit} defaultValues={data} />
      )}
      {currentStep === 2 && (
        <Step2 
          onNext={handleStep2Submit} 
          onBack={() => setCurrentStep(1)} 
        />
      )}
    </div>
  );
};