import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ReviewBo from './pages/ReviewBo';
import AIChatbot from './pages/AIChatbot';
import ProfileX from './pages/ProfileX';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reviewbo" element={<ReviewBo />} />
        <Route path="/ai-chatbot" element={<AIChatbot />} />
        <Route path="/profilex" element={<ProfileX />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
