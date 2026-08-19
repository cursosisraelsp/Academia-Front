import { Icon } from '@/components/Icon/Icon';
import styleIcon from '@/components/Icon/Icon.module.css';
import { FaArrowRight } from "react-icons/fa6";
import { FaSave } from 'react-icons/fa';
import { SectionSpace } from './SectionSpace';
import style from './SectionSpace.module.css';
export const SectionSpacePaso = () =>{

    return (
      
        <SectionSpace estilo={style.sectionSpace}>
            <h2>Paso 1: Selección de Espacios</h2>
            <div className={style.parteFormulario}>
                <p>En esta sección, los usuarios pueden explorar y seleccionar los espacios disponibles para su uso. Se proporciona información detallada sobre cada espacio, incluyendo su capacidad, ubicación y características.</p>
            </div>
            <div className={style.parteIcono}>
                <Icon icon={<FaSave />}  wrapperIconStyle={styleIcon.wrapperIcon} />
                <Icon icon={<FaArrowRight />}  wrapperIconStyle={styleIcon.wrapperIcon} />
            </div>
        </SectionSpace>
    )
}