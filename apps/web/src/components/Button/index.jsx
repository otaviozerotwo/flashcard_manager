import './styles.css';

const Button = ({ label }) => (
  <button className='button-container' type='button'>
    <span className='button-icon' aria-hidden='true'>+</span>
    <span className='button-label'>{label}</span>
  </button>
);

export default Button;
