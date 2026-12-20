import './styles.css';

const Button = ({ text }) => (
  <button className='button-container' type='button'>
    <span className='button-icon' aria-hidden='true'>+</span>
    <span className='button-label'>{text}</span>
  </button>
);

export default Button;
