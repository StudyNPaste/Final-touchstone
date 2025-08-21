import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css';
import { Footer } from './Components/Footer/Footer';
import { Navbar } from './Components/Navbar/Navbar';
import { Home } from './Pages/Home';
import { Books } from './Pages/Books';
import { Contact } from './Pages/Contact';
import { Community } from './Pages/Community'

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/community" element={<Community />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
