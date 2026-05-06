import React from 'react';
import Navbar from './components/navbar.jsx';
import LandingPage from './components/landingPage.jsx';
import Morqiue from './components/morqiue.jsx';
import About from './components/about.jsx';
import Playfull from './components/playfull.jsx';
import Card from './components/card.jsx';
import Ready from './components/ready.jsx';
import Footer from './components/footer.jsx';

function App() {
  return (
    <div className="w-full h-screen text-black">
      <Navbar />
      <LandingPage />
      <Morqiue />
      <About/>
      <Playfull/>
      <Card />
      <Ready />
      <Footer/>
    </div>
  );
}

export default App;
