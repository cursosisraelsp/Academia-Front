import { FaSignOutAlt } from 'react-icons/fa';
import { FiLogOut } from "react-icons/fi";

interface LogoutBotonProps {
  tamanho: number;
  colores: string;
  alineacion:string;
}

const LogoutBoton = ({ tamanho, colores,alineacion }: LogoutBotonProps) => {
  return (
    <div className={alineacion}>
       <FiLogOut size={tamanho} color={colores}/>
    </div>
  );
};

export default LogoutBoton;
/*
const LogoutBoton = ({tamanho , colores}: { tamanho: number; colores: string }) => {
  return (
    <div>
      <FiLogOut size={tamanho} color={colores} />
    </div>
  );
};

export default LogoutBoton;

*/
