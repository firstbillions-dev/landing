import React from 'react';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import Rsvp from './components/Rsvp';

function App() {
  return (
    <div className="min-h-screen text-slate-200 selection:bg-orange-500 selection:text-white overflow-hidden">
      <Hero />
      <EventDetails />
      <Rsvp />
      
      <footer className="py-8 bg-black/80 backdrop-blur text-center text-slate-500 text-sm border-t border-white/5">
        <p className="font-tech mb-2 tracking-widest text-cyan-500">MISSION CONTROL CENTER</p>
        <p>© 2026 Fixie Party Inc. Тыдыщ!</p>
      </footer>
    </div>
  );
}

export default App;