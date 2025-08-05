
import axios from 'axios';
import React, { useState } from 'react'

function Auth({close,isRegistration: initialMode}) {

  const [isRegistration, setIsRegistration] = useState(initialMode);
  const [registerData, setRegisterData] = useState({email: "", password: "", first_name: "", last_name: ""});
  const [loginData, setLoginData] = useState({email: "", password: ""});

function submit(e) {
  e.preventDefault();
  close();
}

async function register(e) {
  e.preventDefault();
  axios.post("http://localhost:3000/register", registerData)
  .then((res) => {
    alert("Тіркелу сәтті өтті! Енді жүйеге қайта кіріңіз!");
    setIsRegistration(false);
  })
}

async function login(e) {
  e.preventDefault();
  axios.post("http://localhost:3000/login", loginData)
  .then(res => {
    const token = res.data.token;
    localStorage.setItem('token', token);
    close();
    window.location.reload();
  })
}

if (isRegistration) {
  return (
    <form className='flex flex-col bg-white gap-6 p-6 w-[400px] rounded absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 'onSubmit={register}>
      <h1 className='text-xl font-bold text-center'>Регистрация</h1>
      <input value={registerData.first_name} onChange={(e) => setRegisterData({...registerData, first_name: e.target.value})} className='outline-0' type="text" placeholder='Атыңыз' />
      <input value={registerData.last_name} onChange={(e) => setRegisterData({...registerData, last_name: e.target.value})} className='outline-0' type="text" placeholder='Фамилияңыз' />
      <input value={registerData.email} onChange={(e) => setRegisterData({...registerData, email: e.target.value})} className='outline-0' type="email" placeholder='Электррондық пошта' />
      <input value={registerData.password} onChange={(e) => setRegisterData({...registerData, password: e.target.value})} className='outline-0' type="password" placeholder='Құпия сөз' />
      <button type='submit' className='bg-blue-500 text-white py-2 rounded cursor-pointer'>Тіркелу</button>
      <p className='text-center underline text-blue-300' onClick={() => setIsRegistration(false)}>Менде аккаунт бар</p>
    </form>
  )
} else {
  return (
    <form className='flex flex-col bg-white gap-6 p-6 w-[400px] rounded absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 'onSubmit={login}>
      <h1 className='text-xl font-bold text-center'>Кіру</h1>
      <input value={loginData.email} onChange={(e) => setLoginData({...loginData, email: e.target.value})} className='outline-0' type="email" placeholder='Электррондық пошта' />
      <input value={loginData.password} onChange={(e) => setLoginData({...loginData, password: e.target.value})} className='outline-0' type="password" placeholder='Құпия сөз' />
      <button type='submit' className='bg-blue-500 text-white py-2 rounded cursor-pointer'>Жүйеге кіру</button>
      <p className='text-center underline text-blue-300' onClick={() => setIsRegistration(true)}>Менде аккаунт жоқ</p>
    </form>
  )
}


  
}

export default Auth