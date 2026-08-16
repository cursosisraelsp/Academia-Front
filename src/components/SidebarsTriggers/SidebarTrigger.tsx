import React, { ReactNode } from 'react';

interface SidebarTriggerProps {
  onClick: () => void;
  isOpen: boolean;
  children: ReactNode; // Permite pasar SVGs, <img>, o elementos <button>
  ariaLabel?: string;
  className?: string;
}

export const SidebarTrigger: React.FC<SidebarTriggerProps> = ({
  onClick,
  isOpen,
  children,
  ariaLabel = "Controlar menú lateral",
  className = "",
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={ariaLabel}
      className={`sidebar-trigger ${className}`}
      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
    >
      {children}
    </button>
  );
};