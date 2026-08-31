import { Icon } from '@/components/Icon/Icon';
import styleIcon from '@/components/Icon/Icon.module.css';
import { FaArrowRight } from "react-icons/fa6";
import { FaSave } from 'react-icons/fa';
import { SectionSpace } from './SectionSpace';
import style from './SectionSpace.module.css';
import { CreateSpacePage } from '@/presentation/pages/CreateSpacePage';


export const SectionSpacePaso = () =>{

    return (
      
        <SectionSpace estilo={style.sectionSpace}>
            <h2>Crea tu espacio</h2>
            <div className={style.parteFormulario}>
                <p>En esta sección, los usuarios pueden explorar y seleccionar los espacios disponibles para su uso. Se proporciona información detallada sobre cada espacio, incluyendo su capacidad, ubicación y características.</p>
            
                <CreateSpacePage />

            </div>
            <div className={style.parteIcono}>
                <Icon icon={<FaSave />}  wrapperIconStyle={styleIcon.wrapperIcon} />
                <Icon icon={<FaArrowRight />}  wrapperIconStyle={styleIcon.wrapperIcon} />
            </div>
        </SectionSpace>
    )
}