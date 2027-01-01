import Button from '../../../../components/Button';
import './styles.css';

const DeckCreated = ({ deckName, onCreateAnother }) => (
  <div className='deck-created-container'>
    <h2 className>Deck criado</h2>
    <p>{`"${deckName}" já está na sua biblioteca.`}</p>

    <div className='deck-created-divider' aria-hidden='true' />

    <div className="deck-created-button-gap">
      <Button
        type='button'
        variant='primary'
        label='Voltar à biblioteca'
        size='large'
        to={'/'}
      />
      <Button
        type='button'
        variant='ghost'
        label='Criar outro deck'
        size='small'
        onClick={onCreateAnother}
        fullWidth
      />
    </div>

  </div>
);

export default DeckCreated;