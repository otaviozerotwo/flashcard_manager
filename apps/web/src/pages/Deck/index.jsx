import DeckHeader from './components/DeckHeader';
import DeckName from './components/DeckName';
import Flashcard from './components/Flashcard';
import Button from '../../components/Button';
import './styles.css';

const Deck = () => {
  return (
    <div className='main-container'>
      <DeckHeader />

      <div className='deck-container'>
        <DeckName />

        <Flashcard />

        <Button
          variante='primary'
          label='Revelar resposta'
          size='large'
          fullWidth 
        />
        <Button
          variante='ghost'
          label='Pular para depois'
          size='medium'
          fullWidth
        />
      </div>
    </div>
  );
}

export default Deck;