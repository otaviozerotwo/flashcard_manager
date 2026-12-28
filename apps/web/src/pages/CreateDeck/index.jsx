import { useState } from 'react';
import DeckHeader from '../../components/DeckHeader';
import TabControl from './components/TabControl';
import Form from './components/Form';
import './styles.css';

const CreateDeck = () => {
  const [activeTab, setActiveTab] = useState('details');

  return (
    <div className='main-container'>
      <DeckHeader linkLabel='Seus decks' />

      <TabControl 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab === 'details' && (
        <Form />
      )}

      {activeTab === 'flashcards' && (
        <></>
      )}
    </div>
  );
}

export default CreateDeck;