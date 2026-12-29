import { useRef, useState } from 'react';
import Button from '../../../../components/Button';

const AddFlashcardsForm = ({ 
  deckName,
  deckSubject,
  deckTabData, 
  onSubmit 
}) => {
  const [front, setFront] = useState(deckTabData.front);
  const [back, setBack] = useState(deckTabData.back);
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

    onSubmit({ front: front.trim(), back: back.trim() });
  };

  return (
    <div className='form-container'>
      <h2 className='form-title'>Adicione flashcards</h2>

      <p className='form-description'>Crie uma frente e um verso. Você pode pular e voltar depois.</p>

      <div className='form-deck-sumary'>
        <span>{deckName}</span>
        <div className='form-deck-sumary-bullet'></div>
        <span>{deckSubject}</span>
      </div>

      <form onSubmit={handleAdd}>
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

        <p className="form-legend">Frente e verso são obrigatórios.</p>

        <div className="form-button-container">
          <Button
            type='submit'
            variante='primary'
            label='Adicionar'
            size='large'
            fullWidth
          />
        </div>
        
        <p className='form-legend'>0 flashcards adicionados</p>

        <div className="form-button-container">
          <Button
            variante='ghost'
            label='Pular por enquanto'
            size='medium'
            fullWidth
            contentAlign='start'
          />
        </div>
      </form>
    </div>
  );
};

export default AddFlashcardsForm;
