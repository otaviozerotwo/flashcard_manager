import { useState } from 'react';
import DeckHeader from '../../components/DeckHeader';
import TabControl from './components/TabControl';
import DeckDetailsForm from './components/DeckDetailsForm';
import AddFlashcardsForm from './components/AddFlashcardsForm';
import './styles.css';

const CreateDeck = () => {
  const [activeTab, setActiveTab] = useState('details');

  return (
    <div className='main-container'>
      <DeckHeader linkLabel='Seus decks' />

      <div className='create-deck-container'>
        <TabControl 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === 'details' && (
          <DeckDetailsForm 
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'flashcards' && (
          <AddFlashcardsForm />
        )}
      </div>
    </div>
  );
}

export default CreateDeck;