import './styles.css';

const Button = ({ 
  label, 
  onClick,
  variante = 'primary',
  size = 'small',
  icon,
  fullWidth = false, 
}) => (
  <button 
    className={[
      'button-container',
      `button-container--${variante}`,
      `button-container--${size}`,
      fullWidth && 'button-container--full-width',
    ].filter(Boolean).join(' ')} 
    type='button' 
    onClick={onClick}
  >
    {icon && <span className='button-icon' aria-hidden='true'>{icon}</span>}
    <span className='button-label'>{label}</span>
  </button>
);

export default Button;
