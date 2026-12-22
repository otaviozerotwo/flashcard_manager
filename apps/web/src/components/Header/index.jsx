import Brand from '../Brand';
import Button from '../Button';
import SearchField from '../SearchField';
import './styles.css';

const Header = () => (
  <header className='header'>
    <Brand />
    <Button 
      label='Novo deck'
    />
    <SearchField 
      placeholder='Buscar por tema ou deck' 
    />
  </header>
);

export default Header;
