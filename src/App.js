
import './App.css';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import { Route, Routes } from 'react-router-dom';
import ProductCardlist from './components/ProductCardList/ProductCardlist';
import ProductDetails from './components/ProductDetailss/ProductDetails'
import Cart from './components/cart/Cart';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Login from './components/login/Login';


function App() {

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path="/products" element={<ProductCardlist />} />
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/products/:id' element={<ProductDetails />}></Route>
      </Routes>
      <Footer />

    </div>
  );
}

export default App;
