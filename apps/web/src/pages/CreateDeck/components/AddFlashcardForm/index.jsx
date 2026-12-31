import { useRef, useState } from 'react';
import Button from '../../../../components/Button';
import './styles.css';

const AddFlashcardForm = ({ 
  buttonLabel, 
  buttonVariant = 'primary',
  onAddFlashcard 
}) => {
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [errors, setErrors] = useState({});
  const frontRef = useRef(null);
  const backRef = useRef(null);

  const handleAdd = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!front.trim()) nextErrors.front = 'O conteúdo da frente é obrigatório.';
    if (!back.trim()) nextErrors.back = 'O conteúdo do verso é obrigatório.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.front) frontRef.current?.focus();
      else backRef.current?.focus();
      return;
    }

    onAddFlashcard({ front: front.trim(), back: back.trim() });
    setFront('');
    setBack('');
    setErrors({});
  };

  return (
    <form onSubmit={handleAdd}>
      <div className='flashcard-fields'>
        <div className='form-field-group'>
          <label htmlFor="flashcardFront">Frente *</label>
          <textarea 
            name="flashcardFront" 
            id="flashcardFront"
            ref={frontRef}
            value={front}
            onChange={(e) => setFront(e.target.value)}
            aria-invalid={Boolean(errors.front)}
            aria-describedby={errors.front ? 'flashcardFront-error' : undefined}
          />
          {errors.front && <span className='error-message' id='flashcardFront-error'>{errors.front}</span>}
        </div>
        <div className='form-field-group'>
          <label htmlFor="flashcardBack">Verso *</label>
          <textarea 
            name="flashcardBack" 
            id="flashcardBack"
            ref={backRef}
            value={back}
            onChange={(e) => setBack(e.target.value)}
            aria-invalid={Boolean(errors.back)}
            aria-describedby={errors.back ? 'flashcardBack-error' : undefined}
          />
          {errors.back && <span className='error-message' id='flashcardBack-error'>{errors.back}</span>}
        </div>
      </div>

      <p className="form-legend">* Frente e verso são obrigatórios.</p>

      <div className="form-button-container">
        <Button
          type='submit'
          variant={buttonVariant}
          label={buttonLabel}
          size='large'
          fullWidth
        />
      </div>
    </form>
  );
};

export default AddFlashcardForm;
