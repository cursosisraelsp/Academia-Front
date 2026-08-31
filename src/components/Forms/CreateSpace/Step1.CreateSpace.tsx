// src/presentation/components/Step1.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema, Step1Values } from "@/domain/schemas/createSpace.schema";
import { Icon } from "@/components/Icon/Icon";
import { FaArrowRight } from "react-icons/fa";
import styles from './Step.module.css';
interface Step1Props {
  onNext: (values: Step1Values) => void;
  defaultValues?: Partial<Step1Values>;
}

export const Step1 = ({ onNext, defaultValues }: Step1Props) => {
  const { register, handleSubmit, formState: { errors } } = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2>Paso 1: Información Básica</h2>
      
      <div>
        <label htmlFor="name">Nombre del espacio</label>
        <input id="name" {...register("name")} placeholder="Ej. Laboratorio IoT" />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </div>

      <button disabled={register.name != null} type="submit" className={styles.botonSeguinte}>
        <span>Siguiente</span> <Icon icon={<FaArrowRight />}/>
      </button>
    </form>
  );
};

/*
  
// src/presentation/components/Step1.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "@/infra/persistence/form.store";
import { step1Schema, Step1Values } from "@/domain/schemas/createSpace.schema";

export const Step1 = () => {
  const navigate = useNavigate();
  const { data, updateData } = useFormStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      name: data.name || "",
      category: data.category || "",
    },
  });

  const onSubmit = (values: Step1Values) => {
    updateData(values); // Delegamos la persistencia al adaptador
    navigate("/step2"); // Solicitamos navegación
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Paso 1: Información básica</h2>
      <input {...register("name")} placeholder="Nombre del espacio" />
      {errors.name && <p>{errors.name.message}</p>}
      
      <input {...register("category")} placeholder="Categoría" />
      {errors.category && <p>{errors.category.message}</p>}

      <button type="submit">Siguiente</button>
    </form>
  );
};

*/