import { useRef, useState } from 'react';
import Button from '../../../../components/Button';

const DeckDetailsForm = ({ 
  deck,
  onDeckChange,
  onContinue,
  onCreateEmpty
}) => {
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const subjectRef = useRef(null);

  const normalizedDeck = {
    name: deck.name.trim(),
    subject: deck.subject.trim(),
    description: deck.description.trim()
  };

  const validateDeck = () => {
    const nextErrors = {};

    if (!normalizedDeck.name) nextErrors.name = 'O nome é obrigatório.';
    if (!normalizedDeck.subject) nextErrors.subject = 'O tema é obrigatório.';

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
    } else if (nextErrors.subject) {
      subjectRef.current?.focus();
    }
    
    return Object.keys(nextErrors).length === 0;
  }

  const handleContinue = (e) => {
    e.preventDefault();

    if (!validateDeck()) return;

    onContinue(normalizedDeck);
  }

  const handleCreateEmpty = () => {
    if (!validateDeck()) return;

    onCreateEmpty(normalizedDeck);
  }

  return (
    <div className='form-container'>
      <h2 className='form-title'>Criar deck</h2>

      <p className='form-description'>Defina o nome e o tema. Flashcards podem entrar agora ou depois.</p>

      <form onSubmit={handleContinue}>
        <div className='form-field-group'>
          <label htmlFor="deckName">Nome do deck *</label>
          <input 
            type="text" 
            name="deckName" 
            id="deckName"
            ref={nameRef}
            value={deck.name}
            onChange={(e) => onDeckChange({ name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'deckName-error' : undefined}
          />
          {errors.name && <span className='error-message' id='deckName-error'>{errors.name}</span>}
        </div>
        <div className='form-field-group'>
          <label htmlFor="deckSubject">Tema *</label>
          <input 
            type="text" 
            name="deckSubject" 
            id="deckSubject" 
            ref={subjectRef}
            value={deck.subject}
            onChange={(e) => onDeckChange({ subject: e.target.value })}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'deckSubject-error' : undefined}
          />
          {errors.subject && <span className='error-message' id='deckSubject-error'>{errors.subject}</span>}
        </div>
        <div className='form-field-group'>
          <label htmlFor="deckDescription">Descrição (opcional)</label>
          <textarea 
            name="deckDescription" 
            id="deckDescription"
            value={deck.description}
            onChange={(e) => onDeckChange({ description: e.target.value })}
          />
        </div>
        
        <p className='form-legend'>* Campo obrigatório</p>

        <div className='form-button-container'>
          <Button
            type='submit'
            variant='primary'
            label='Continuar'
            size='large'
            fullWidth
          />
          <Button
            type='button'
            variant='ghost'
            label='Criar deck vazio'
            size='medium'
            fullWidth
            contentAlign='start'
            onClick={handleCreateEmpty}
          />
        </div>
      </form>
    </div>
  );
};

export default DeckDetailsForm;
