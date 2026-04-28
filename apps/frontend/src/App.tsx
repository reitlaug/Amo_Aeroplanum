import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Ranking from './Ranking';
import FlightList from './FlightList';
import FlightInfo from './FlightInfo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/flights/:planeId" element={<FlightList />} />
        <Route path="/flight/:flightIata" element={<FlightInfo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;