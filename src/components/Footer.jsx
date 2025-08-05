import React from 'react'

// Бұл компонент сайттың төменгі панелі. Әлеуметтік желі иконкалары мен авторлық құқық бар.

function Footer() {
  return (
    <footer className='bg-gray-300 text-green-950 flex justify-center gap-8 p-2 max-sm:flex-col items-center'>

      {/* Авторлық құқық мәтіні */}
        <h1 className='font-medium text-[14px] max-sm:font-light'>© 2025 Adilbek Tokishov. All rights reserved.</h1>

    </footer>
  )
}

export default Footer