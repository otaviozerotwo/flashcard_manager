import { Link } from 'react-router';
import { formatTwoDigits } from '../../../../utils';
import './styles.css';

const DeckLibrary = ({ decks, loadStatus, loadError, selectedSubject, searchTerm }) => {
  if (loadStatus === 'loading') {
    return <p role='status' className='load-status'>Carregando decks...</p>;
  }

  if (loadStatus === 'error') {
    return <p role='alert' className='load-status'>{loadError}</p>
  }

  if (decks.length === 0) {
    return (
      <p className='load-status'>
        {selectedSubject
          ? `Nenhum deck encontrado para ${selectedSubject}.`
          : `Nenhum deck ou tema encontrado para ${searchTerm}.`}
      </p>
    )
  }

  return (
    <div>
      <div className='deck-list-label'>
        <p>DECK / TEMA</p>
        <p>FLASHCARDS</p>
      </div>

      <ul>
        {decks.map((deck, index) => (
          <li key={deck.id} className='deck-list-item'>
            <Link className='deck-list-link' to={`/decks/${deck.id}`}>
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
                <p>Estudar</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeckLibrary;