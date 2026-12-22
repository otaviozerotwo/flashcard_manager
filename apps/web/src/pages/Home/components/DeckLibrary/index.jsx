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
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className='deck-name'>
                <p>{deck.name}</p>
                <span>{deck.subject}</span>
              </div>
            </div>

            <div className='flashcards-info'>
              <span>24 FLASHCARDS</span>
              <img src="/assets/icons/open-deck-arrow.svg" alt="" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeckLibrary;