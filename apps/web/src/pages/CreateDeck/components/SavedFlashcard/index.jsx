import './styles.css';

const SavedFlashcard = ({ front, back }) => (
  <article className='saved-flashcard'>
    <div className='saved-flashcard-side'>
      <span className='saved-flashcard-label'>FRENTE</span>
      <p className='saved-flashcard-text'>{front}</p>
    </div>

    <div className="saved-flashcard-divider" aria-hidden='true'/>

    <div className='saved-flashcard-side'>
      <span className='saved-flashcard-label'>VERSO</span>
      <p className='saved-flashcard-text'>{back}</p>
    </div>
  </article>
);

export default SavedFlashcard;