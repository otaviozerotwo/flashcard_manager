import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getDeckById } from '../../api/decks';
import { listFlashcards } from '../../api/flashcards';
import Button from '../../components/Button';
import DeckHeader from './components/DeckHeader';
import DeckName from './components/DeckName';
import Flashcard from './components/Flashcard';
import './styles.css';

const Deck = () => {
  const { id } = useParams();
  const [deck, setDeck] = useState(null);
  const [flashcards, setFlashcards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadStatus, setLoadStatus] = useState('loading');
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadDeckData() {
      setLoadStatus('loading');
      setLoadError(null);
      setDeck(null);
      setFlashcards([]);

      try {
        const [deckData, flashcardList] = await Promise.all([
          getDeckById(id),
          listFlashcards({ deckId: id }),
        ]);

        if (cancelled) return;

        setDeck(deckData);
        setFlashcards(flashcardList);
        setCurrentIndex(0);
        setLoadStatus('success');
      } catch (error) {
        if (cancelled) return;

        console.error('Unable to load deck data:', error);
        setLoadError('Não foi possível carregar este baralho. Tente novamente.');
        setLoadStatus('error');
      }
    }

    loadDeckData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const currentFlashCard = flashcards[currentIndex] ?? null;
  // const progress = flashcards.length > 0
  //   ? ((currentIndex + 1) / flashcards.length) * 100
  //   : 0;

  return (
    <div className='main-container'>
      <DeckHeader />

      {loadStatus === 'loading' && (
        <p className='deck-status' role='status'>Carregando baralho...</p>
      )}

      {loadStatus === 'error' && (
        <p className='deck-status' role='alert'>{loadError}</p>
      )}

      {loadStatus === 'success' && (
        <div className='deck-container'>
          <DeckName
            deckName={deck.name}
            flashcardIndex={flashcards.length > 0 ? currentIndex + 1 : 0}
            totalFlashcards={flashcards.length}
          />

          {flashcards.length === 0 ? (
            <p className='deck-status' role='status'>
              Este deck ainda não tem flashcards.
            </p>
          ) : (
            <>
              <Flashcard 
                flashcard={currentFlashCard}
              />

              <Button
                variante='primary'
                label='Revelar resposta'
                size='large'
                fullWidth
              />
              <Button
                variante='ghost'
                label='Pular para depois'
                size='medium'
                fullWidth
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Deck;
