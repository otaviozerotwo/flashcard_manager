import Button from '../../../../components/Button';

const AddFlashcardsForm = ({ deckName, deckSubject }) => (
  <div className='form-container'>
    <h2 className='form-title'>Adicione flashcards</h2>

    <p className='form-description'>Crie uma frente e um verso. Você pode pular e voltar depois.</p>

    <div>
      <span>{deckName}</span>
      <span>{deckSubject}</span>
    </div>

    <form>
      <div className='form-field-group'>
        <label htmlFor="">Frente *</label>
        <textarea name="" id=""></textarea>
      </div>
      <div className='form-field-group'>
        <label htmlFor="">Verso *</label>
        <textarea name="" id=""></textarea>
      </div>

      <p className="form-legend">Frente e verso são obrigatórios.</p>

      <div className="form-button-container">
        <Button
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

export default AddFlashcardsForm;