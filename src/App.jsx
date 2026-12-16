import React from 'react'
import './App.css';
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home';
import { Route, Routes } from 'react-router-dom';
import Product from './Pages/Product';


function App() {
  return ( 
    <div>
      <Navbar />

        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/products' element={<Product />} />
        </Routes>

      <Footer /> 
    </div>
  )
}

export default App



// BrowserRouter --> Routes -->  (multiple) Route