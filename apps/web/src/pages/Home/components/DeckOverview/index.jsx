import './styles.css';

const DeckOverview = ({ deckCount, flashcardCount }) => {
  const formatCount = (count) =>
    Number.isInteger(count) && count >= 0
      ? String(count).padStart(2, '0')
      : '_';

  return (
    <>
      <h1 className='title'>Seus decks</h1>
      
      <div className='resume'>
        <span>{formatCount(deckCount)} DECKS</span>
        <div className='divider'></div>
        <span>{formatCount(flashcardCount)} FLASHCARDS</span>
      </div>
    </>
  );
}

export default DeckOverview;