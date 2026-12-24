import Brand from '../Brand';
import Button from '../Button';
import SearchField from '../SearchField';
import './styles.css';

const Header = () => (
  <header className='header'>
    <Brand />
    <Button 
      variante='primary'
      label='Novo deck'
      icon='+'
      size='small'
    />
    <SearchField 
      placeholder='Buscar por tema ou deck' 
    />
  </header>
);

export default Header;
