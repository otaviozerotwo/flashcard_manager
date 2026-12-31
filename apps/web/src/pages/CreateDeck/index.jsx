import { useState } from 'react';
import DeckHeader from '../../components/DeckHeader';
import TabControl from './components/TabControl';
import DeckDetailsForm from './components/DeckDetailsForm';
import FlashcardsStep from './components/FlashcardsStep';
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

  const updateDeck = (changes) => {
    setDeck((current) => ({ ...current, ...changes }));
    setDetailsCompleted(false);
  }

  const finishDeck = async (deckData, cards) => {
    console.log({ deck: deckData, flashcards: cards });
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

  return (
    <div className='main-container'>
      <DeckHeader 
        linkLabel={activeTab === 'flashcard' ? 'Voltar' : 'Seus decks'}
        onBack={
          activeTab === 'flashcard'
            ? () => setActiveTab('details')
            : undefined 
        }
      />

      <div className='create-deck-container'>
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
      </div>
    </div>
  );
}

export default CreateDeck;