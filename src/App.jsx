import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar.jsx'
import Home from './pages/home.jsx'
import Footer from './components/footer.jsx'
import Blogs from './pages/blogs.jsx'
import Contact_us from './pages/contact_us.jsx'
import More_products from './pages/more_products.jsx'

function App() {
  return (
    <div>
      <Navbar/>
     

      <Routes>
       <Route path='/' element={<Home/>}></Route>
        <Route path='/contact_us' element={<Contact_us />}></Route>
        <Route path='/blogs' element={<Blogs />}></Route>
        <Route path='/more_products' element={<More_products/>}></Route>
      
        


      </Routes>
      <Footer/>
      

      
      
    </div>
  )
}

export default App
