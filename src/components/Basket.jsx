import React from 'react'
import CancelIcon from '@mui/icons-material/Cancel';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';


function Basket({close, fishes=[], setProducts, cartIds, setCartIds}) {


  // Корзинадан товарды жою функциясы
  async function removeFromCart(products_id) {
    const token = localStorage.getItem('token');
    if (!token) return alert("Жүйеге кіріңіз");

    try {
      await axios.delete(`http://localhost:3000/basket/${products_id}`, {                 //Серверге DELETE сұранысы жіберіледі
        headers: { Authorization: `Bearer ${token}` }                                //Токен — headers ішіне қосылады (пайдаланушыны тану үшін)
      });
      
      // Жойылған товарды күйден(state) алып тастау
      setProducts(prev => prev.filter(item => item.products_id !== products_id));           //setApples(...) — товарлар тізімінен өшірілген товарды алып тастайды
      setCartIds(prev => prev.filter(id => id !== products_id));                       //setCartIds(...) — корзина ішіндегі ID тізімінен де сол ID-ны өшіреді
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }


  // Товардын quantity (саны) арттыру/азайту функциясы
  async function updateQuantity(products_id, newQty) {
    if (newQty < 1) return; // Сан теріс не 0 болмауы тиіс

    const token = localStorage.getItem('token');
    if (!token) return alert("Жүйеге кіріңіз");

    try {
      await axios.patch(`http://localhost:3000/basket/${products_id}`, {              //Серверге PATCH сұранысы жіберіледі (деректі жартылай жаңарту)
        quantity: newQty                                                          // жаңа мән жіберіледі
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Күй(state) ішіндегі товардын quantity-ін жаңарту
      setProducts(prev =>                                                               //Корзина ішіндегі товарлардын тізімі prev арқылы алынады
        prev.map(item =>
          item.products_id === products_id ? { ...item, quantity: newQty } : item          //Егер item.phone_id сәйкес болса: Сол элементтің quantity-ін жаңартады  ,  Басқа элементтер сол күйінде қалады
        )
      );
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }


  return (
    <div className='bg-white h-screen w-auto flex flex-col absolute right-0 top-0 p-4 gap-2 max-md:w-1/2 max-md:p-2 max-md:gap-4'>
      <div className='text-black flex justify-between max-md:justify-around'>
        <h1 className='text-xl text-red-800 font-bold'>Себет</h1>
        <CloseIcon onClick={close} className='cursor-pointer' />
      </div>

      {fishes.length === 0 ? (
          <p>Себет бос</p>
        ) : (
          <div className='flex flex-col gap-6 overflow-auto'>
            {
              fishes.map(fish => (
                <div key={fish.products_id} className='min-w-[150px] flex gap-4'>
              <img className='w-[100px] max-md:w-[70px] max-md:h-[70px]' src={fish.img} alt="" />
              <div className='flex flex-col gap-2'>
                <h3 className='font-medium max-md:text-[10px]'>{fish.title}</h3>
                <p className='text-green-800 font-bold'>{fish.price} тг</p>

                {/* Quantity басқару */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(fish.products_id, fish.quantity - 1)}
                        className="bg-gray-300 px-2 rounded hover:bg-gray-400"
                      >-</button>
                      <span>{fish.quantity}</span>
                      <button
                        onClick={() => updateQuantity(fish.products_id, fish.quantity + 1)}
                        className="bg-gray-300 px-2 rounded hover:bg-gray-400"
                      >+</button>
                    </div>
              </div>
              {/* Жою кнопкасы */}
                  <CancelIcon
                    onClick={() => removeFromCart(fish.products_id)}
                    className="cursor-pointer text-red-500"
                  />
            </div>
              ))
            }

<button className='bg-blue-600 text-white rounded py-2 max-md:w-1/2 max-md:self-center'>Сатып алу</button>


          </div>
        )
      }

     
      
    </div>
  )
}

export default Basket