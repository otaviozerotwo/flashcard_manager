import { Link } from 'react-router';
import './styles.css';

const Button = ({ 
  type = 'button',
  label, 
  onClick,
  variant = 'primary',
  size = 'small',
  icon,
  fullWidth = false,
  contentAlign = 'center',
  to
}) => {
  const className = [
    'button-container',
    `button-container--${variant}`,
    `button-container--${size}`,
    contentAlign === 'start' && 'button-container--content-start',
    fullWidth && 'button-container--full-width',
  ]
    .filter(Boolean)
    .join(' '); 
  
  const content = (
    <>
      {icon && (
        <img 
          className='button-icon'
          src={icon} 
          aria-hidden='true' 
          alt=''
        />
      )}
      <span className='button-label'>{label}</span>
    </>
  );
  if (to) {
    return (
      <Link 
        to={to}
        className={className}
      >
        {content}
      </Link>
    );
  }
  return (
    <button 
      className={className}
      type={type}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

export default Button;
