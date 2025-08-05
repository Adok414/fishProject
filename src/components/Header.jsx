import React, { useEffect, useState } from 'react';
import logo from '../images/logo.png';
import SearchIcon from '@mui/icons-material/Search';
import Auth from './Auth';
import Basket from './Basket';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import AddCallIcon from '@mui/icons-material/AddCall';
import Modal from '@mui/material/Modal';
import axios from 'axios';

function Header({ cartIds, setCartIds }) {
  
  const [account, setAccount] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [isRegistration, setIsRegistration] = useState(true);
  const [userName, setUserName] = useState(null);
  const [cartData, setCartData] = useState([]); 

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleAccountMenu = () => setAccount(!account);

  // handleCart функциясы - себетті ашып, серверден дерек сұрайды
  const handleCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Алдымен жүйеге кіріңіз.");
      return;
    }
    try {
      const res = await axios.get("http://localhost:3000/basket", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCartData(res.data);
      setCartIds(res.data.map(item => item.products_id));
      setCartOpen(true);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios
        .get("http://localhost:3000/profile", { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setUserName(res.data.first_name))
        .catch(err => console.log(err.message));
    }
  }, []);

  return (
    <header cartIds={cartIds} setCartIds={setCartIds}>
      <div className='flex justify-between bg-gray-300 max-md:flex-col'>
        <a href="#" className='px-4 py-4 max-md:self-center'>
          <img className='w-[80px] h-[80px]' src={logo} alt="logo" />
        </a>

        <div className='flex flex-col items-center'>
          <div className='flex items-center py-5 max-md:flex-col'>
            <p className='text-red-800 font-bold'>
              <AddCallIcon className='text-green-600' /> +77778882244
            </p>
            <form className="relative flex gap-2 px-4 py-2">
              <input type="text" placeholder="Іздеу..." className="border rounded px-2 py-1 w-full pr-10 bg-white" />
              <button className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <SearchIcon className="text-blue-600 cursor-pointer hover:scale-108 transition-all duration-700" />
              </button>
            </form>
          </div>

          <nav>
            <ul className='hidden xl:flex items-center gap-12 font-semibold text-base'>
              <li className='p-3 hover:bg-sky-900 hover:text-white rounded-md transition-all cursor-pointer duration-500'><a href="#home">Басты бет</a></li>
              <li className='p-3 hover:bg-sky-900 hover:text-white rounded-md transition-all cursor-pointer duration-500'><a href="#products">Товарлар</a></li>
              <li className='p-3 hover:bg-sky-900 hover:text-white rounded-md transition-all cursor-pointer duration-500'><a href="#about">Біз туралы</a></li>
              <li className='p-3 hover:bg-sky-900 hover:text-white rounded-md transition-all cursor-pointer duration-500'><a href="#akilkenes">Ақыл-кеңес</a></li>
              <li className='p-3 hover:bg-sky-900 hover:text-white rounded-md transition-all cursor-pointer duration-500'><a href="#contacts">Байланыс түрлері</a></li>
            </ul>

            <div className="md:hidden">
              <button onClick={toggleMenu}>
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </nav>

          {menuOpen && (
            <ul className="md:hidden flex flex-col space-y-4 px-4 text-gray-700 text-[18px] bg-white py-4 items-center">
              <li><a href="#home" onClick={() => setMenuOpen(false)}>Басты бет</a></li>
              <li><a href="#products" onClick={() => setMenuOpen(false)}>Товарлар</a></li>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>Біз туралы</a></li>
              <li><a href="#akilkenes" onClick={() => setMenuOpen(false)}>Ақыл-кеңес</a></li>
              <li><a href="#contacts" onClick={() => setMenuOpen(false)}>Байланыс түрлері</a></li>
            </ul>
          )}
        </div>

        <div className='flex flex-col gap-2 items-center px-4 py-4'>

          {/* Account & Cart */}
          <div className='relative flex gap-4 items-center px-4 py-4'>
            {userName ? (
              <div className='relative'>
                <p onClick={toggleAccountMenu} className='flex flex-col items-center text-cyan-900 underline font-semibold cursor-pointer'>
                  <AccountCircleIcon className="text-4xl hover:scale-125 transition-all duration-700 text-cyan-800" />
                  {userName}
                </p>
                {account && (
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-[140px] text-sm bg-cyan-800 text-white shadow-lg rounded-md p-2 z-10">
                    <ul>
                      <li
                        className="cursor-pointer rounded-md hover:bg-white hover:text-cyan-800 px-4 py-2"
                        onClick={() => {
                          localStorage.removeItem('token');
                          setUserName(null);
                          setAccount(false);
                          window.location.reload();
                        }}
                      >
                        Шығу
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className='flex flex-col items-center'>
                <AccountCircleIcon onClick={toggleAccountMenu} className="text-4xl cursor-pointer hover:scale-125 transition-all duration-700 text-cyan-800" />
                <p className='text-cyan-950 font-semibold'>Аккаунт</p>
                {account && (
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-[120px] text-sm bg-cyan-800 text-white shadow-lg rounded-md p-2 z-10">
                    <ul>
                      <li className="cursor-pointer rounded-md hover:bg-white hover:text-cyan-800 px-4 py-2" onClick={() => { setIsRegistration(false); setFormOpen(true); }}>Кіру</li>
                      <li className="cursor-pointer rounded-md hover:bg-white hover:text-cyan-800 px-4 py-2" onClick={() => { setIsRegistration(true); setFormOpen(true); }}>Регистрация</li>
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className='flex flex-col items-center'>
              <ShoppingBasketIcon onClick={handleCart} className="text-4xl cursor-pointer hover:scale-125 transition-all duration-700 text-emerald-800" />
              <p className='text-emerald-950 font-semibold'>Себет</p>
            </div>
          </div>

          {/* Cart Modal */}
          {cartOpen && (
            <Modal open={cartOpen} onClose={() => setCartOpen(false)}>
              <Basket 
                close={() => setCartOpen(false)} 
                fishes={cartData} 
                setProducts={setCartData} 
                setCartIds={setCartIds} 
                cartIds={cartIds} 
              />
            </Modal>
          )}

          {/* Auth Modal */}
          {formOpen && (
            <Modal open={formOpen} onClose={() => setFormOpen(false)}>
              <Auth close={() => setFormOpen(false)} isRegistration={isRegistration} />
            </Modal>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
