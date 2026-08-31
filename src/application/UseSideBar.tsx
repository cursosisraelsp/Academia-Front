import { useState, useCallback } from 'react';

export interface UseSidebarReturn {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
}

export const useSidebar = (initialState: boolean = false): UseSidebarReturn => {
  const [isOpen, setIsOpen] = useState<boolean>(initialState);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return { isOpen, toggle, close };
};