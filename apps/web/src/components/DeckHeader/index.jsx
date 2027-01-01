import { Link } from 'react-router';
import Brand from '../Brand';
import './styles.css';

const DeckHeader = ({ linkLabel, onBack }) => (
  <header className='deck-header'>
    <Brand />

    {onBack ? (
      <button
        className='back-button back-button--action'
        type='button'
        onClick={onBack}
      >
        <img src="/assets/icons/back-arrow.svg" alt="" />
        {linkLabel}
      </button>
    ) : (
      <Link className='back-button' to={'/'}>
        <img src="/assets/icons/back-arrow.svg" alt="" />
        {linkLabel}
      </Link>
    )}
  </header>
);

export default DeckHeader;