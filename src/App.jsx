import React from 'react'
import './App.css';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Product from './Pages/Product';

function App() {
  return ( 
    <div>
      <Navbar />

      <Product />

      <Footer />
    </div>
  )
}

export default App

