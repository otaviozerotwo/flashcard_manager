import Brand from '../Brand';
import Button from '../Button';
import SearchField from '../SearchField';
import './styles.css';

const Header = ({ value, onChange }) => (
  <header className='header'>
    <Brand />
    <Button 
      variante='primary'
      label='Novo deck'
      icon='+'
      size='small'
    />
    <SearchField 
      value={value}
      onChange={onChange}
    />
  </header>
);

export default Header;
