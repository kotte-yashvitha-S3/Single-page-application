import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Build from './Pages/Build';
import Process from './Pages/Process';
import Services from './Pages/Services';
import Solutions from './Pages/Solutions';
import Insights from './Pages/Insights';
import Careers from './Pages/Careers';
import Contacts from './Pages/Contacts';

export default function App() {
  return (
    <div className="App">
      <Navbar />

      <main>
        <div className="stars" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <Home />
        <About />
        <Build />
        <Process />
        <Services />
        <Solutions />
        <Insights />
        <Careers />
        <Contacts />
      </main>

      <Footer />
    </div>
  );
}
