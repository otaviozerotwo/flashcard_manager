import Button from '../../../../components/Button';
import AddFlashcardForm from '../AddFlashcardForm';
import SavedFlashcard from '../SavedFlashcard';
import './styles.css';

const FlashcardsStep = ({ 
  deck,
  flashcards,
  onAddFlashcard,
  onFinish
}) => {
  const hasSavedFlashcards = flashcards.length > 0;
  const count = flashcards.length;

  const title = hasSavedFlashcards
    ? 'Flashcards do deck'
    : 'Adicione flashcards';

  const description = hasSavedFlashcards
    ? `${count} ${count === 1 ? 'card adicionado' : 'cards adicionados'}. Você pode incluir mais ou concluir.`
    : 'Crie uma frente e um verso. Você pode pular e voltar depois.';

  const finishLabel = count === 0
    ? 'Pular por enquanto'
    : `Criar deck com ${count} ${count === 1 ? 'flashcard' : 'flashcards'}`;

  const finishVariant = count === 0 ? 'ghost' : 'primary';

  return (
    <div className='form-container'>
      <h2 className='form-title'>{title}</h2>

      <p className="form-description">{description}</p>

      <div className='form-deck-sumary'>
        <span>{deck.name}</span>
        <div className='form-deck-sumary-bullet'></div>
        <span>{deck.subject}</span>
      </div>

      {flashcards.map((flashcard) => (
        <SavedFlashcard 
          key={flashcard.id}
          front={flashcard.front}
          back={flashcard.back}
        />
      ))}

      {hasSavedFlashcards && (
        <p className='next-card-info'>PRÓXIMO FLASHCARD</p>
      )}

      <AddFlashcardForm
        buttonLabel={
          hasSavedFlashcards
            ? 'Adicionar outro flashcard'
            : 'Adicionar à lista'
        }
        buttonVariant={hasSavedFlashcards ? 'outline' : 'primary'}
        onAddFlashcard={onAddFlashcard}
      />

      <p className='count-info'>{count} flashcards na lista</p>
      
      <div className="form-button-container">
        <Button
          type='button'
          variant={finishVariant}
          size='large'
          label={finishLabel}
          onClick={onFinish}
          contentAlign={hasSavedFlashcards ? 'center' : 'start'}
        />
      </div>

      {hasSavedFlashcards && (
        <p className='later-helper'>Você poderá adicionar mais cartões depois.</p>
      )}
    </div>
  );
};

export default FlashcardsStep;