import './styles.css';

const Flashcard = ({ flashcard, side }) => (
  <div className='flashcard-container'>
    <p className='flashcard-label'>{side}</p>
    <p className='flashcard-content'>
      {side === 'Frente' ? flashcard.front : flashcard.back}
    </p>
  </div>
);

export default Flashcard;