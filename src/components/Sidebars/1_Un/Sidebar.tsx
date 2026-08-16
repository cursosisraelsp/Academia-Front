import { useState } from 'react';
import Link from 'next/link';
import styles from './Sidebar.module.css';

interface MenuItem {
  label: string;
  href: string;
}

interface SidebarProps {
  items: MenuItem[];
  defaultOpen?: boolean;
}

export const Sidebar = ({ items, defaultOpen = false }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <aside className={`transition-all duration-300 ${isOpen ? 'w-64' : 'w-64'}`}>
      <button className={`${styles.botonMenu} ${styles.sidebarTitle}  ${styles.anchura}`} onClick={() => setIsOpen(!isOpen)}>
        {/* Botón de control */}un botón de control
      </button>
      
      <nav>
        {items.map((item) => (
          <Link className={styles.linkSinSubrayado} key={item.href} href={item.href}>
            {isOpen && <div className={`${styles.sidebarContainer} `}>{item.label}</div> }
          </Link>
        ))}
      </nav>
    </aside>
  );
};

