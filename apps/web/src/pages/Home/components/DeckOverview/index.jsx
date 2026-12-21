import './styles.css';

const DeckOverview = ({ decks, flashcards }) => (
  <>
    <h1 className='title'>Seus decks</h1>
    
    <div className='resume'>
      <span>{decks} DECKS</span>
      <div className='divider'></div>
      <span>{flashcards} FLASHCARDS</span>
    </div>
  </>
);

export default DeckOverview;