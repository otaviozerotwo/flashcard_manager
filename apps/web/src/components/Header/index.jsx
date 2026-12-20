import Brand from '../Brand';
import Button from '../Button';
import SearchField from '../SearchField';
import './styles.css';

const Header = () => (
  <header className='header'>
    <Brand />
    <Button text='Novo baralho' />
    <SearchField placeholder='Buscar por matéria ou baralho' />
  </header>
);

export default Header;
