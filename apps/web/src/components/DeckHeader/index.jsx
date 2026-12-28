import { Link } from 'react-router';
import Brand from '../Brand';
import './styles.css';

const DeckHeader = ({ linkLabel }) => (
  <header className='deck-header'>
    <Brand />
    <Link className='back-button' to={'/'}>
      <img src="/assets/icons/back-arrow.svg" alt="" />
      {linkLabel}
    </Link>
  </header>
);

export default DeckHeader;