import './styles.css';

const Button = ({ label, onClick }) => (
  <button className='button-container' type='button' onClick={onClick}>
    <span className='button-icon' aria-hidden='true'>+</span>
    <span className='button-label'>{label}</span>
  </button>
);

export default Button;
