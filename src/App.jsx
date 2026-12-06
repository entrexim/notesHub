import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar.jsx'
import Home from './pages/home.jsx'
import Footer from './components/footer.jsx'
import Blogs from './pages/blogs.jsx'
import Contact_us from './pages/contact_us.jsx'
import More_products from './pages/more_products.jsx'
import More_tools from './pages/More_tools.jsx'
import Return_info from './pages/Return_info.jsx'
import Privacy_info from './pages/Privacy_info.jsx'


function App() {
  return (
    <div>
      <Navbar/>
     

      <Routes>
       <Route path='/' element={<Home/>}></Route>
        <Route path='/contact_us' element={<Contact_us />}></Route>
        <Route path='/blogs' element={<Blogs />}></Route>
        <Route path='/more_products' element={<More_products/>}></Route>
        <Route path='/privacy_info' element={<Privacy_info />}></Route>
        <Route path='/return_info' element={<Return_info />}></Route>
        <Route path='/more_tools' element={<More_tools />}></Route>
      
        


      </Routes>
      <Footer/>
      

      
      
    </div>
  )
}

export default App
