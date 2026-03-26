import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MarketsPage from './pages/MarketsPage';
import OffersPage from './pages/OffersPage';
import PackagesPage from './pages/PackagesPage';
import SubscribePage from './pages/SubscribePage';
import ContactPage from './pages/ContactPage';
import FloatingChat from './components/FloatingChat';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950" dir="rtl">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/markets" element={<MarketsPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/subscribe" element={<SubscribePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingChat />
      </div>
    </Router>
  );
}

export default App;
