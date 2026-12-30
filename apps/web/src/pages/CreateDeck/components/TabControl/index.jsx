import './styles.css';

const TabControl = ({ activeTab, onTabChange, canOpenFlashcards }) => (
  <nav className='tab-container' aria-label='Etapas para criar decks'>
    <ul className='tab-list'>
      <li>
        <button 
          type="button"
          onClick={() => onTabChange('details')}
          aria-current={activeTab === 'details' ? 'step' : undefined}
          className={`tab-list-item${activeTab === 'details' ? ' tab-list-item--selected' : ''}`}
        >
          01 DETALHES
        </button>
      </li>
      <li>
        <button 
          type="button"
          onClick={() => onTabChange('flashcards')}
          disabled={!canOpenFlashcards}
          aria-current={activeTab === 'flashcards' ? 'step' : undefined}
          className={`tab-list-item${activeTab === 'flashcards' ? ' tab-list-item--selected' : ''}`}
        >
          02 FLASHCARDS
        </button>
      </li>
    </ul>
  </nav>
);

export default TabControl;