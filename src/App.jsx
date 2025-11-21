import Header from './components/Header';
import Sign_up from './pages/Sign_up';
import Sign_in from './pages/Sign_in';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import NotFound from './pages/NotFound';
import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
function App() {
 const [theme , setTheme] = useState('light');
 const [products , setProducts] = useState([]);
 const [cartItems , setCartItems] = useState([]);
 const getProducts = () => {
  const URL = import.meta.env.VITE_MAIN_URL ;
   fetch(`${URL}/items`).then(res=>res.json()).then(data=>{setProducts(data);
   })
  }
  useEffect(()=>{
    getProducts();
  },[])
  return (
    <div className='bg-gray-300'>
      <Header />
    <Routes>
     <Route path='/sign_up' element={<Sign_up />} />
     <Route path='/' element={<Home />} />
     <Route path='/products' element={<Products products={products} />} />
     <Route path='/cart' element={<Cart />} />
     <Route path='/*' element={<NotFound/>} />
     <Route path='/sign' element={<Sign_in/>} />
    </Routes>
    
    </div>
  )
}

export default App
