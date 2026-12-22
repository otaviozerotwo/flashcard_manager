import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import DeckFilter from './components/DeckFilter';
import DeckLibrary from './components/DeckLibrary';
import DeckOverview from './components/DeckOverview';
import './styles.css';
import { listDecks } from '../../api/decks';
import { listFlashcards } from '../../api/flashcards';

const Home = () => {
  const [deckCount, setDeckCount] = useState(null);
  const [flashcardCount, setFlashcardCount] = useState(null);
  const [decks, setDecks] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadDecks() {
      try {
        const deckList = await listDecks();

        if (!cancelled) {
          setDeckCount(deckList.length);
          setDecks(deckList);
        }
      } catch (error) {
        console.error('Unable to load the decks:', error);
      }
    }

    async function loadFlashcards() {
      try {
        const flashcardList = await listFlashcards();

        if (!cancelled) {
          setFlashcardCount(flashcardList.length);
        }
      } catch (error) {
        console.error('Unable to load the flashcards.', error);
      }
    }

    loadDecks();
    loadFlashcards();

    return () => {
      cancelled = true;
    };
  }, []);

  const subjects = [...new Set(
    decks.map((deck) => deck.subject).filter(Boolean)
  )];

  const filteredDecks =
    selectedSubject === null
      ? decks
      : decks.filter((deck) => deck.subject === selectedSubject);

  return (
    <div className='main-container'>
      <Header />
      
      <main>
        <DeckOverview 
          deckCount={deckCount}
          flashcardCount={flashcardCount}
        />

        <DeckFilter 
          subjects={subjects}
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
        />

        <DeckLibrary 
          decks={filteredDecks}
        />
      </main>
    </div>
  );
}

export default Home;