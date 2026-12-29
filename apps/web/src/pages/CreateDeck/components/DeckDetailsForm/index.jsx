import { useRef, useState } from 'react';
import Button from '../../../../components/Button';

const DeckDetailsForm = ({ initialData, onNext }) => {
  const [name, setName] = useState(initialData.name);
  const [subject, setSubject] = useState(initialData.subject);
  const [description, setDescription] = useState(initialData.description);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const subjectRef = useRef(null);

  const handleNext = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'O nome é obrigatório.';
    if (!subject.trim()) nextErrors.subject = 'O tema é obrigatório.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else subjectRef.current?.focus();
      return;
    }

    onNext({ name: name.trim(), subject: subject.trim(), description });
  }

  return (
    <div className='form-container'>
      <h2 className='form-title'>Criar deck</h2>

      <p className='form-description'>Defina o nome e o tema. Flashcards podem entrar agora ou depois.</p>

      <form onSubmit={handleNext}>
        <div className='form-field-group'>
          <label htmlFor="deckName">Nome do deck *</label>
          <input 
            type="text" 
            name="deckName" 
            id="deckName"
            ref={nameRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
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
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        
        <p className='form-legend'>* Campo obrigatório</p>

        <div className='form-button-container'>
          <Button
            type='submit'
            variante='primary'
            label='Continuar'
            size='large'
            fullWidth
          />
          <Button
            variante='ghost'
            label='Criar deck vazio'
            size='medium'
            fullWidth
            contentAlign='start'
          />
        </div>
      </form>
    </div>
  );
};

export default DeckDetailsForm;
