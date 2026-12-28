import Brand from '../../../../components/Brand';
import Button from '../../../../components/Button';
import SearchField from '../../../../components/SearchField';
import './styles.css';

const HomeHeader = ({ value, onChange }) => (
  <header className='header'>
    <Brand />
    <Button 
      variante='primary'
      label='Novo deck'
      icon='/assets/icons/add-icon.svg'
      size='small'
      to={'/decks/new'}
    />
    <SearchField 
      value={value}
      onChange={onChange}
    />
  </header>
);

export default HomeHeader;
