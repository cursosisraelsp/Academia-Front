import React from 'react';
interface SectionSpaceProps {
    children: React.ReactNode;
    estilo?: string;
}
export const SectionSpace = ({ children , estilo}: SectionSpaceProps) => {
    return (
        <section className={estilo}>
            {children}
        </section>
    )
}