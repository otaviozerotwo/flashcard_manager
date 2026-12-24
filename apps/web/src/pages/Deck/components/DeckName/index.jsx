import './styles.css';
import { formatTwoDigits } from '../../../../utils';

const DeckName = ({ deckName, flashcardIndex, totalFlashcards }) => (
  <div className='deck-name-container'>
    <h2>{deckName}</h2>
    <span>
      {`${formatTwoDigits(flashcardIndex)} / ${formatTwoDigits(totalFlashcards)}`}
    </span>
  </div>
);

export default DeckName;
