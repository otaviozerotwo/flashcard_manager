import './styles.css';

const ProgressBar = ({ totalFlashcards, flashcardIndex }) => {
  if (totalFlashcards <= 0) return null;

  const completed = Math.min(
    Math.max(flashcardIndex + 1, 0),
    totalFlashcards
  );

  return (
    <div 
      className='progress-bar' 
      role='progressbar'
      aria-label='Deck Progress'
      aria-valuemin={0}
      aria-valuemax={totalFlashcards}
      aria-valuenow={completed}
      aria-valuetext={`${completed} from ${totalFlashcards} flashcards`}
    >
      {Array.from({ length: totalFlashcards }, (_, index) => (
        <span
          key={index}
          className={`progress-bar__segment${
            index < completed ? ' progress-bar__segment--active' : ''
          }`}
          aria-hidden='true'
        />
      ))}
    </div>
  );
}

export default ProgressBar;