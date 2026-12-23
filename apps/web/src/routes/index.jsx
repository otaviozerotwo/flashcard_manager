import { Routes, Route } from 'react-router';
import Home from '../pages/Home';
import Deck from '../pages/Deck';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/decks/:id' element={<Deck />} />
    </Routes>
  );
}