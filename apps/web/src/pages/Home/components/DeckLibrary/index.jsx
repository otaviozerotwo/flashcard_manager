import './styles.css';

const DeckLibrary = () => (
  <div>
    <div className='deck-list-label'>
      <p>DECK / TEMA</p>
      <p>FLASHCARDS</p>
    </div>

    <ul>
      <li className='deck-list-item'>
        <div className='deck-info'>
          <span className='deck-count'>01</span>
          <div className='deck-name'>
            <p>Conceitos básicos</p>
            <span>JAVASCRIPT</span>
          </div>
        </div>

        <div className='flashcards-info'>
          <span>24 FLASHCARDS</span>
          <img src="/assets/icons/open-deck-arrow.svg" alt="" />
        </div>
      </li>
      <li className='deck-list-item'>
        <div className='deck-info'>
          <span className='deck-count'>02</span>
          <div className='deck-name'>
            <p>Web Scraping</p>
            <span>PYTHON</span>
          </div>
        </div>

        <div className='flashcards-info'>
          <span>22 FLASHCARDS</span>
          <img src="/assets/icons/open-deck-arrow.svg" alt="" />
        </div>
      </li>
      <li className='deck-list-item'>
        <div className='deck-info'>
          <span className='deck-count'>03</span>
          <div className='deck-name'>
            <p>Busca e ordenação</p>
            <span>ALGORITMOS</span>
          </div>
        </div>

        <div className='flashcards-info'>
          <span>20 FLASHCARDS</span>
          <img src="/assets/icons/open-deck-arrow.svg" alt="" />
        </div>
      </li>
    </ul>
  </div>
);

export default DeckLibrary;