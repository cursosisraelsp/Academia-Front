import Link from 'next/link';
import styles from './Sidebar.dos.module.css';

import { useSidebar } from '../../../hooks/UseSideBar';
import { SidebarToggleButton } from '../../SidebarToggles/SidebarToggleButton';
import { Button } from '@/stories/Button';
import ButtonLogout from '@/components/Buttons/Logout/ButtonLogout';

interface SidebarProps {
  // Las hacemos opcionales (?)
  isOpen?: boolean;
  onToggle?: () => void;
  items: { href: string; label: string }[];
}
export const SidebarDos = ({ isOpen: propIsOpen, onToggle: propOnToggle, items }: SidebarProps) => {
  const { isOpen, toggle } = useSidebar(false);
// Usamos el operador Nullish Coalescing (??)
  // Si propIsOpen existe, lo usamos; si es undefined, usamos el estado del hook
  const activeIsOpen = propIsOpen ?? isOpen;
  const activeOnToggle = propOnToggle ?? toggle;
  return (
        <aside className={`${styles.mnLateral} transition-all duration-300 ${styles.wrapper} ${activeIsOpen ? 'w-64' : 'w-64'}`}>
            <SidebarToggleButton isOpen={activeIsOpen} onToggle={activeOnToggle} className={styles.algButton} />   

            <nav className = {styles.wrapper}>
              {items.map((item) => (
                <Link className={styles.linkSinSubrayado} key={item.href} href={item.href}>
                  {activeIsOpen && <div className={`${styles.sidebarContainer} `}>{item.label}</div> }
                </Link>
              ))}
            </nav>

            {activeIsOpen && <ButtonLogout tamanho={24} colores="white" />}
        </aside>
    );
};