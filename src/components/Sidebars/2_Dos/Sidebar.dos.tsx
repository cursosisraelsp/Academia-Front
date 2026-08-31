import Link from 'next/link';
import styles from './Sidebar.dos.module.css';

import { useSidebar } from '../../../application/UseSideBar';
import { SidebarToggleButton } from '../../SidebarToggles/SidebarToggleButton';
import ButtonLogout from '@/components/Buttons/Logout/ButtonLogout';

interface SidebarProps {
  // Las hacemos opcionales (?)
  isOpen?: boolean;
  onToggle?: () => void;
  items: { href: string; label: string ;icon: React.ReactNode;}[];
}
export const SidebarDos = ({ isOpen: propIsOpen, onToggle: propOnToggle, items }: SidebarProps) => {
  const { isOpen, toggle } = useSidebar(false);
// Usamos el operador Nullish Coalescing (??)
  // Si propIsOpen existe, lo usamos; si es undefined, usamos el estado del hook
  const activeIsOpen = propIsOpen ?? isOpen;
  const activeOnToggle = propOnToggle ?? toggle;
  return (
        <aside className={`${styles.mnLateral} transition-all duration-300 ${styles.wrapper} ${activeIsOpen ? 'w-64' : 'w-64'}`}>
            <SidebarToggleButton isOpen={activeIsOpen} onToggle={activeOnToggle} className={activeIsOpen ? styles.algButton : styles.algButton2} />   

            <nav >
              {items.map((item) => (
                <Link className={styles.linkSinSubrayado} key={item.href} href={item.href}>
                  {<div className={`${styles.sidebarContainer} `}><span className={styles.espacioIcono}>{item.icon}</span>{activeIsOpen && <span>{item.label}</span>}</div> }
                </Link>
              ))}
            </nav>

            {<div className={styles.alineacionLogoutTotal}><ButtonLogout tamanho={24} colores="black" alineacion={styles.alineacionLogout}/>  {activeIsOpen && <span>Logout</span>}</div>}
        </aside>
    );
};