import { useEffect, useState } from 'react';
import HomeHeader from './components/HomeHeader';
import DeckFilter from './components/DeckFilter';
import DeckLibrary from './components/DeckLibrary';
import DeckOverview from './components/DeckOverview';
import { listDecks } from '../../api/decks';
import { listFlashcards } from '../../api/flashcards';
import './styles.css';

const Home = () => {
  const [deckCount, setDeckCount] = useState(null);
  const [flashcardCount, setFlashcardCount] = useState(null);
  const [decks, setDecks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [loadStatus, setLoadStatus] = useState('loading');
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadHomeData() {
      try {
        const [deckList, flashcardList] = await Promise.all([
          listDecks(),
          listFlashcards(),
        ]);

        if (cancelled) return;

        const countsByDeck = new Map();

        for (const flashcard of flashcardList) {
          countsByDeck.set(
            flashcard.deckId,
            (countsByDeck.get(flashcard.deckId) ?? 0) + 1
          );
        }

        setDecks(
          deckList.map((deck) => ({
            ...deck,
            flashcardCount: countsByDeck.get(deck.id) ?? 0,
          }))
        );
        setDeckCount(deckList.length);
        setFlashcardCount(flashcardList.length);
        
        setLoadStatus('success');
      } catch (error) {
        console.error('Unable to load home data:', error);
        setLoadError('Unable to load home data');
      }
    }

    loadHomeData();

    return () => {
      cancelled = true;
    };
  }, []);

  const normalize = (value = '') =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

  const query = normalize(searchTerm);

  const subjects = [...new Set(
    decks.map((deck) => deck.subject).filter(Boolean)
  )];

  const filteredDecks = decks.filter((deck) => {
    const matchesSubject =
      selectedSubject === null || deck.subject === selectedSubject;

    const searchableText = normalize(`${deck.name ?? ''} ${deck.subject ?? ''}`);
    const matchesSearch = !query || searchableText.includes(query);

    return matchesSubject && matchesSearch;
  });

  return (
    <div className='main-container'>
      <HomeHeader 
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      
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
          loadStatus={loadStatus}
          loadError={loadError}
          selectedSubject={selectedSubject}
          searchTerm={searchTerm}
        />
      </main>
    </div>
  );
}

export default Home;
