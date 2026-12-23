import './styles.css';

import { Link } from 'react-router';
import Brand from '../../../../components/Brand';

const DeckHeader = () => (
  <header className='deck-header'>
    <Brand />
    <Link className='back-button' to={'/'}>
      <img src="/assets/icons/back-arrow.svg" alt="" />
      Decks
    </Link>
  </header>
);

export default DeckHeader;