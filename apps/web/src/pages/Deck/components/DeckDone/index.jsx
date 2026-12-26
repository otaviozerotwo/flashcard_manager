import './styles.css';

const DeckDone = ({ totalFlashcards }) => (
  <div className='card-container'>
    <div className='check-icon-container'>
      <img src="/assets/icons/check-icon.svg" alt="" />
    </div>
    <h2>Você viu todos os flashcards.</h2>
    <p>Os {totalFlashcards} flashcards deste deck foram abertos.</p>
  </div>
);

export default DeckDone;