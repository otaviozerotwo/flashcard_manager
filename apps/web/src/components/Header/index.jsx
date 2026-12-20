import Brand from '../Brand';
import Button from '../Button';
import './styles.css';

const Header = () => (
  <header className='header'>
    <Brand />

    <div>
      <Button />
    </div>
  </header>
);

export default Header;