import React from 'react';
import { LuPanelLeftOpen, LuPanelLeftClose } from 'react-icons/lu';
import { SidebarTrigger } from '../SidebarsTriggers/SidebarTrigger';

interface SidebarToggleButtonProps {
  /** Estado actual del sidebar (abierto o cerrado) */
  isOpen: boolean;
  /** Función que dispara el cambio de estado */
  onToggle: () => void;
  /** Clase opcional para estilos personalizados */
  className?: string;
}

export const SidebarToggleButton: React.FC<SidebarToggleButtonProps> = ({
  isOpen,
  onToggle,
  className,
}) => {
  return (
    <SidebarTrigger
      onClick={onToggle}
      isOpen={isOpen}
      ariaLabel={isOpen ? "Cerrar panel lateral" : "Abrir panel lateral"}
      className={className}
    >
      {/* Cambio dinámico del icono optimizado para accesibilidad (A11y) */}
      {isOpen ? (
        <LuPanelLeftClose size={22} aria-hidden="true" />
      ) : (
        <LuPanelLeftOpen size={22} aria-hidden="true" />
      )}
    </SidebarTrigger>
  );
};