import { Route, Routes } from 'react-router-dom'
import './App.css'
// ractt toastify 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Popular from './components/Popular';
import Product from './pages/Product';
import Collection from './pages/Collection';
import Footer from './components/Footer';
import About from './pages/About';
import Login from './pages/Login';
function App() {

  return (
    <div className=''>
      <ToastContainer />
      <Header/>
      <Routes>
        <Route path='' element={
            <>
              <Hero />
              <Popular />
              <Footer/>

            </>
        } />

        <Route path='/product/:productId' element={<Product/>}/>
    
        <Route path='/collection' element={
          <>
          <Collection/>
          <Footer/>
          </>
          } />
        <Route path='/collection/:name' element={<Collection/>} />
        <Route path='/about' element={
          <>
          <About/>
          <Footer/>
          </>
        } />
        <Route path='/login' element={<Login/>} />
         
      </Routes>
      {/* <Footer/> */}

    </div>
  )
}

export default App
