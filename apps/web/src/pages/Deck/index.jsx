import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getDeckById } from '../../api/decks';
import { listFlashcards } from '../../api/flashcards';
import Button from '../../components/Button';
import DeckHeader from '../../components/DeckHeader';
import DeckName from './components/DeckName';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import DeckDone from './components/DeckDone';
import './styles.css';

const Deck = () => {
  const { id } = useParams();
  const [deck, setDeck] = useState(null);
  const [flashcards, setFlashcards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [side, setSide] = useState('Frente');
  const [deckStatus, setDeckStatus] = useState('loading');
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadDeckData() {
      setDeckStatus('loading');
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
        setDeckStatus('studying');
      } catch (error) {
        if (cancelled) return;

        console.error('Unable to load deck data:', error);
        setDeckStatus('error');
        setLoadError('Não foi possível carregar este baralho. Tente novamente.');
      }
    }

    loadDeckData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const currentFlashCard = flashcards[currentIndex] ?? null;

  const handleShowAnswer = () => {
    setSide('Resposta');
  }

  const handleSkip = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, flashcards.length - 1));

    if (currentIndex === flashcards.length - 1) {
      setDeckStatus('complete');
    }
  }

  const handleCardAnswer = () => {
    setSide('Frente');
    setCurrentIndex((prev) => Math.min(prev + 1, flashcards.length - 1));

    if (currentIndex === flashcards.length - 1) {
      setDeckStatus('complete');
    }
  }
  
  const handleDeckReset = () => {
    setCurrentIndex(0);
    setDeckStatus('studying');
  }

  return (
    <div className='main-container'>
      <DeckHeader 
        linkLabel='Seus decks' 
      />

      {deckStatus === 'loading' && (
        <p className='deck-status' role='status'>Carregando deck...</p>
      )}

      {deckStatus === 'error' && (
        <p className='deck-status' role='alert'>{loadError}</p>
      )}

      <div className='deck-container'>
        {deckStatus === 'studying' && (
          <>
            <DeckName
              deckName={deck.name}
              flashcardIndex={flashcards.length > 0 ? currentIndex + 1 : 0}
              totalFlashcards={flashcards.length}
            />

            <ProgressBar
              totalFlashcards={flashcards.length}
              flashcardIndex={flashcards.length > 0 ? currentIndex : 0}
            />

            {flashcards.length === 0 ? (
              <p className='deck-status' role='status'>
                Este deck ainda não tem flashcards.
              </p>
            ) : (
              <>
                <Flashcard
                  flashcard={currentFlashCard}
                  side={side}
                />

                {side === 'Frente' ? (
                  <div className='question-actions'>
                    <Button
                      variant='primary'
                      label='Revelar resposta'
                      size='large'
                      fullWidth
                      onClick={handleShowAnswer}
                    />
                    <Button
                      variant='ghost'
                      label='Pular para depois'
                      size='medium'
                      fullWidth
                      onClick={handleSkip}
                    />
                  </div>
                ) : (
                  <div className='answer-actions'>
                    <Button
                      variant='outline'
                      label='Errei'
                      size='medium'
                      fullWidth
                      onClick={handleCardAnswer}
                    />
                    <Button
                      variant='primary'
                      label='Acertei'
                      size='medium'
                      fullWidth
                      onClick={handleCardAnswer}
                    />
                  </div>
                )}
              </>
            )}
          </>
        )}

        {deckStatus === 'complete' && (
          <>
            <DeckDone
              totalFlashcards={flashcards.length}
            />

            <div className='question-actions'>
              <Button
                variant='primary'
                label='Revisar deck'
                size='large'
                fullWidth
                onClick={handleDeckReset}
              />

              <Link to={'/'}>
                <Button
                  variant='ghost'
                  label='Voltar aos decks'
                  size='medium'
                  fullWidth
                />
              </Link>

            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Deck;
