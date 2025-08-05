import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';

function FishDetails() {
  
  const [fish, setFish] = useState(null);

  const products_id = useParams().id;

  useEffect(() => {
    axios.get("http://localhost:3000/fish/" + products_id)
    .then(res => setFish(res.data))
    .catch(err => alert(err.message));
  }, [products_id]);

  if(!fish) {
    return <div className='flex justify-center items-center h-full'>Деректер жүктелуде...</div>
  }

  return (
    <div className='flex py-8 px-16 gap-10 items-center max-md:flex-col'>
      <img className='w-1/3' src={fish.img} alt="" />
      <div className='space-y-6'>
        <h1 className='text-2xl font-extrabold'>{fish.title}</h1>
        <p className='text-[18px]'>{fish.discription}</p>
        <p className='text-green-700 font-extrabold text-[21px]'>{fish.price} тг</p>
        <button
  onClick={() => {
    axios.post("http://localhost:3000/basket", { products_id: fish.products_id, quantity: 1 })
      .then(() => alert("Товар себетке қосылды!"))
      .catch(e => alert(e.response?.data?.error || e.message));
  }}
  className='bg-blue-600 text-white py-2 px-6 rounded cursor-pointer hover:bg-blue-700 hover:scale-110 transition-transform duration-700'
>
  Себетке қосу
</button>

      </div>
    </div>
  )
}

export default FishDetails