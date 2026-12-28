import Button from '../../../../components/Button';

const DeckDetailsForm = ({ setActiveTab }) => (
  <div className='form-container'>
    <h2 className='form-title'>Criar deck</h2>

    <p className='form-description'>Defina o nome e o tema. Flashcards podem entrar agora ou depois.</p>

    <form>
      <div className='form-field-group'>
        <label htmlFor="">Nome do deck *</label>
        <input type="text" name="" id="" />
      </div>
      <div className='form-field-group'>
        <label htmlFor="">Tema *</label>
        <input type="text" name="" id="" />
      </div>
      <div className='form-field-group'>
        <label htmlFor="">Descrição (opcional)</label>
        <textarea name="" id=""></textarea>
      </div>
      
      <p className='form-legend'>* Campo obrigatório</p>

      <div className='form-button-container'>
        <Button
          variante='primary'
          label='Continuar'
          size='large'
          fullWidth
          onClick={() => setActiveTab('flashcards')}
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

export default DeckDetailsForm;
