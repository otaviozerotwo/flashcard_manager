import { useState } from 'react';
import DeckHeader from '../../components/DeckHeader';
import TabControl from './components/TabControl';
import DeckDetailsForm from './components/DeckDetailsForm';
import AddFlashcardsForm from './components/AddFlashcardsForm';
import './styles.css';

const CreateDeck = () => {
  const [activeTab, setActiveTab] = useState('details');
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    description: '',
    front: '',
    back: ''
  });

  const handleUpdateData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData}));
  };

  const handleNextStep = (deckTabData) => {
    handleUpdateData(deckTabData);
    setActiveTab('flashcards');
  };

  const handleSubmit = async (flashcardTabData) => {
    const payload = { ...formData, ...flashcardTabData };

    console.log('Sending to backend:', payload);
  };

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
            initialData={formData}
            onNext={handleNextStep}
          />
        )}

        {activeTab === 'flashcards' && (
          <AddFlashcardsForm 
            deckName={formData.name}
            deckSubject={formData.subject}
            deckTabData={formData}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}

export default CreateDeck;