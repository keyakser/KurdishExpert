
import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Landing } from './components/Landing';
import { Pricing } from './components/Pricing';
import { Analyzer } from './components/Analyzer';
import { Login, Signup } from './components/Auth';
import { Profile } from './components/Profile';
import { About } from './components/About';
import { CorporateDemo } from './components/CorporateDemo';
import { useAppContext } from './contexts/AppContext';

const MainContent = () => {
  const { currentView } = useAppContext();

  switch (currentView) {
    case 'tool':
      return <div className="max-w-7xl mx-auto px-6 py-12"><Analyzer /></div>;
    case 'pricing':
      return <Pricing />;
    case 'login':
      return <div className="max-w-md mx-auto px-6 py-20"><Login /></div>;
    case 'signup':
      return <div className="max-w-md mx-auto px-6 py-20"><Signup /></div>;
    case 'profile':
      return <div className="max-w-4xl mx-auto px-6 py-12"><Profile /></div>;
    case 'about':
      return <About />;
    case 'demo':
      return <CorporateDemo />;
    case 'home':
    default:
      return <Landing />;
  }
}

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-apple-darkBg text-apple-darkGray dark:text-apple-lightGray font-sans transition-colors duration-500 flex flex-col">
      <Header />
      <main className="flex-grow pt-[52px]">
        <MainContent />
      </main>
      <Footer />
    </div>
  );
}

export default App;
