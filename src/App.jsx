import React, { useState } from 'react';
import ProductList from './ProductList.jsx';
import AboutUs from './AboutUs.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  function navigate(next) {
    setPage(next);
    window.scrollTo(0, 0);
  }
  if (page !== 'home') return <ProductList page={page} navigate={navigate} />;
  return <main className="landing-page">
    <section className="landing-intro">
      <span className="eyebrow">Bring nature indoors</span>
      <h1>Paradise Nursery</h1>
      <p>Where Green Meets Serenity</p>
      <button className="primary" onClick={() => navigate('plants')}>Get Started</button>
    </section>
    <AboutUs />
  </main>;
}
