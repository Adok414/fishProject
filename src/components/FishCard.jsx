import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

function FishCard( {fish, cartIds, setCartIds} ) {
  const isInCart = cartIds.includes(fish.products_id);

  async function addToCard() {
    try {
      await axios.post("http://localhost:3000/basket", { products_id: fish.products_id, quantity: 1 });
      alert("Товар себетке қосылды!");
      setCartIds(prev => [...prev, fish.products_id]); // cartIds-ке қосу
    } catch(e) {
      alert(e.response?.data?.error || e.message);
    }
  }


  return (
    <div className='flex flex-col justify-between gap-5 p-4 bg-white shadow-lg rounded-lg'>
        <img className='w-[100px] h-[100px] self-center object-contain' src={fish.img} alt="" />
        <Link to={`/fish/${fish.products_id}`}><h3 className='hover:underline font-semibold text-gray-900'>{fish.title}</h3></Link>
        
        <p className='text-green-700 font-extrabold'>{fish.price} тг</p>
        <button
        onClick={addToCard}
        disabled={isInCart}
        className={`p-2 rounded cursor-pointer transition-transform duration-700
          ${isInCart ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105'}`}
      >
        {isInCart ? 'Себетке қосылды ✅' : 'Себетке қосу'}
      </button>
    </div>
  )
}

export default FishCard