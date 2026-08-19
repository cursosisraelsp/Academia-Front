
interface IconProps {
  icon: React.ReactNode;
  size?: number;
  color?: string;
  wrapperIconStyle?: string;
}


export const Icon = ({ icon, size, color, wrapperIconStyle }: IconProps) => {
  return (
    <div className={wrapperIconStyle}>
        <span style={{ fontSize: size, color: color }}>
            {icon}
        </span>
    </div>
    
  );
}