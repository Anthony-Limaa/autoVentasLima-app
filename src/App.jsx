import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Vehicles from './pages/Vehicles/Vehicles';
import Services from './pages/Services/Services';
import Contact from './pages/Contact/Contact';
import SearchResults from './pages/SearchResults/SearchResults';
import VehicleDetails from './pages/VehicleDetails/VehicleDetails';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/vehicle/:id" element={<VehicleDetails />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
