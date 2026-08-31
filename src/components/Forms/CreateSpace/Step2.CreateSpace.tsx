// src/presentation/components/Step2.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step2Schema, Step2Values } from "@/domain/schemas/createSpace.schema";

interface Step2Props {
  onNext: (values: Step2Values) => void;
  onBack: () => void;
  defaultValues?: Partial<Step2Values>;
}

export const Step2 = ({ onNext, onBack, defaultValues }: Step2Props) => {
  const { register, handleSubmit, formState: { errors } } = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2>Paso 2: Documentación</h2>
      
      <div>
        {/* data-testid obligatorio para sincronizar con la función play de la historia */}
        <input 
          type="file" 
          data-testid="file-input" 
          {...register("documents")} 
          multiple 
        />
        {errors.documents && <p style={{ color: "red" }}>{errors.documents.message}</p>}
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        <button type="button" onClick={onBack}>Atrás</button>
        <button type="submit">Finalizar</button>
      </div>
    </form>
  );
};

/*

// src/presentation/components/Step2.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormStore } from  "@/infra/persistence/form.store";
import { step2Schema, Step2Values } from "@/domain/schemas/createSpace.schema";

export const Step2 = () => {
  const { data, updateData } = useFormStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    // Nota: Los FileList no tienen "defaultValues" persistibles fácilmente, 
    // pero mantenemos la estructura por consistencia.
  });

  const onSubmit = (values: Step2Values) => {
    updateData(values); // Persistimos archivos en el store
    
    // Aquí, al tener el objeto completo, ejecutamos la lógica final
    const finalPayload = { ...data, ...values };
    console.log("Datos completos para enviar a la API:", finalPayload);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Paso 2: Documentación</h2>
      <input type="file" data-testid="file-input" {...register("documents")} multiple />
      {errors.documents && <p>{errors.documents.message}</p>}

      <button type="button" onClick={() => window.history.back()}>Atrás</button>
      <button type="submit">Finalizar</button>
    </form>
  );
};

*/