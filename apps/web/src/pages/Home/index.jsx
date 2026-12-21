import Header from '../../components/Header';
import DeckFilter from './components/DeckFilter';
import DeckLibrary from './components/DeckLibrary';
import DeckOverview from './components/DeckOverview';
import './styles.css';

const Home = () => (
  <div className='main-container'>
    <Header />
    
    <main>
      <DeckOverview 
        decks='03'
        flashcards='06'
      />

      <DeckFilter />

      <DeckLibrary />
    </main>
  </div>
);

export default Home;