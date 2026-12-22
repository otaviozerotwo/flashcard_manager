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

  useEffect(() => {
    let cancelled = false;

    async function loadDecks() {
      try {
        const deckList = await listDecks();

        if (!cancelled) {
          setDeckCount(deckList.length);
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

  return (
    <div className='main-container'>
      <Header />
      
      <main>
        <DeckOverview 
          deckCount={deckCount}
          flashcardCount={flashcardCount}
        />

        <DeckFilter />

        <DeckLibrary />
      </main>
    </div>
  );
}

export default Home;