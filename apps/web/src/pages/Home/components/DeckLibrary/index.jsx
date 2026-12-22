import { formatTwoDigits } from '../../../../utils';
import './styles.css';

const DeckLibrary = ({ decks }) => {
  return (
    <div>
      <div className='deck-list-label'>
        <p>DECK / TEMA</p>
        <p>FLASHCARDS</p>
      </div>

      <ul>
        {decks.map((deck, index) => (
          <li key={deck.id} className='deck-list-item'>
            <div className='deck-info'>
              <span className='deck-count'>
                {formatTwoDigits(index + 1)}
              </span>
              <div className='deck-name'>
                <p>{deck.name}</p>
                <span>{deck.subject}</span>
              </div>
            </div>

            <div className='flashcards-info'>
              <span>
                {`${formatTwoDigits(deck.flashcardCount)} FLASHCARDS`}
              </span>
              <img src="/assets/icons/open-deck-arrow.svg" alt="" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeckLibrary;