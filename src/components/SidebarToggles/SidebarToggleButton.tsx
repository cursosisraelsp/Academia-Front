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
    <div className={className}>
      <SidebarTrigger
            onClick={onToggle}
            isOpen={isOpen}
            ariaLabel={isOpen ? "Cerrar panel lateral" : "Abrir panel lateral"}
            
          >
            {/* Cambio dinámico del icono optimizado para accesibilidad (A11y) */}
            {isOpen ? (
              <LuPanelLeftClose size={26} aria-hidden="true" />
            ) : (
              <LuPanelLeftOpen size={26} aria-hidden="true" />
            )}
          </SidebarTrigger>
    </div>
    
  );
};