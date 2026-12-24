import './styles.css';

const Flashcard = ({ flashcard }) => (
  <div className='flashcard-container'>
    <p className='flashcard-label'>Frente</p>
    <p className='flashcard-content'>{flashcard.front}</p>
  </div>
);

export default Flashcard;