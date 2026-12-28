import './styles.css';

const TabControl = ({ activeTab, setActiveTab }) => (
  <nav className='tab-container'>
    <ul className='tab-list'>
      <li>
        <button 
          type="button"
          onClick={() => setActiveTab('details')}
          className={`tab-list-item${activeTab === 'details' ? ' tab-list-item--selected' : ''}`}
        >
          01 DETALHES
        </button>
      </li>
      <li>
        <button 
          type="button"
          onClick={() => setActiveTab('flashcards')}
          className={`tab-list-item${activeTab === 'flashcards' ? ' tab-list-item--selected' : ''}`}
        >
          02 FLASHCARDS
        </button>
      </li>
    </ul>
  </nav>
);

export default TabControl;