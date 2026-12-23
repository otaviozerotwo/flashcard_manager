import DeckHeader from './components/DeckHeader';
import DeckName from './components/DeckName';
import Flashcard from './components/Flashcard';
import './styles.css';

const Deck = () => {
  return (
    <div className='main-container'>
      <DeckHeader />

      <div className='deck-container'>
        <DeckName />

        <Flashcard />

        <button type="button">Revelar resposta</button>
        <button type="button">Pular para depois</button>
      </div>
    </div>
  );
}

export default Deck;