import { useState } from 'react';
import { createDeck } from '../../api/decks.js';
import DeckHeader from '../../components/DeckHeader';
import TabControl from './components/TabControl';
import DeckDetailsForm from './components/DeckDetailsForm';
import FlashcardsStep from './components/FlashcardsStep';
import DeckCreated from './components/DeckCreated';
import './styles.css';

const CreateDeck = () => {
  const [activeTab, setActiveTab] = useState('details');
  const [deck, setDeck] = useState({
    name: '',
    subject: '',
    description: '',
  });
  const [flashcards, setFlashcards] = useState([]);
  const [detailsCompleted, setDetailsCompleted] = useState(false);
  const [createdDeck, setCreatedDeck] = useState(null);
  const canGoBackToDetails = !createdDeck && activeTab === 'flashcards';

  const updateDeck = (changes) => {
    setDeck((current) => ({ ...current, ...changes }));
    setDetailsCompleted(false);
  }

  const finishDeck = async (deckData, cards) => {
    const savedDeck = await createDeck({ ...deckData, flashcards: cards });

    console.log(deckData, cards)

    setCreatedDeck(savedDeck);
  }

  const handleContinue = (deckData) => {
    setDeck(deckData);
    setDetailsCompleted(true);
    setActiveTab('flashcards');
  }

  const handleAddFlashcard = ({ front, back }) => {
    setFlashcards((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        front,
        back,
      },
    ]);
  }
  
  const handleCreateEmpty = (deckData) => {
    setDeck(deckData);
    return finishDeck(deckData, []);
  }

  const handleFinish = () => {
    return finishDeck(deck, flashcards);
  }

  const handleCreateAnother = () => {
    setDeck({
      name: '',
      subject: '',
      description: '',
    });
    setFlashcards([]);
    setDetailsCompleted(false);
    setCreatedDeck(null);
    setActiveTab('details');
  }

  return (
    <div className='main-container'>
      <DeckHeader 
        linkLabel={canGoBackToDetails ? 'Voltar' : 'Seus decks'}
        onBack={canGoBackToDetails ? () => setActiveTab('details') : undefined}
      />

      <div className='create-deck-container'>
        {createdDeck ? (
          <DeckCreated
            deckName={createdDeck.name}
            onCreateAnother={handleCreateAnother}
          />
        ) : (
          <>
            <TabControl
              activeTab={activeTab}
              canOpenFlashcards={detailsCompleted}
              onTabChange={(tab) => {
                if (tab === 'details' || detailsCompleted) {
                  setActiveTab(tab);
                }
              }}
            />

            {activeTab === 'details' && (
              <DeckDetailsForm
                deck={deck}
                onDeckChange={updateDeck}
                onContinue={handleContinue}
                onCreateEmpty={handleCreateEmpty}
              />
            )}

            {activeTab === 'flashcards' && (
              <FlashcardsStep
                deck={deck}
                flashcards={flashcards}
                onBack={() => setActiveTab('details')}
                onAddFlashcard={handleAddFlashcard}
                onFinish={handleFinish}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CreateDeck;
