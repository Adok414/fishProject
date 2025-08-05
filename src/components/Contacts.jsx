import React from 'react';
import { Phone, Email, LocationOn } from '@mui/icons-material';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';

function ContactCards() {
  const info = [
    { icon: <Phone className="text-blue-500 text-3xl" />, label: 'Телефон', value: '+7 777 888 2244' },
    { icon: <Email className="text-green-500 text-3xl" />, label: 'Пошта', value: 'info@company.com' },
    { icon: <LocationOn className="text-red-500 text-3xl" />, label: 'Мекенжай', value: 'Атырау, Қазақстан' },
  ];

  return (
    <section className="min-h-[500px] px-6 py-10  flex items-center justify-center bg-transparent">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-3xl font-bold mb-10 text-blue-950">Байланыс ақпараты</h2>

        {/* Байланыс карталары */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {info.map((item, i) => (
            <div key={i} className="bg-gray-300 p-8 rounded-2xl shadow hover:shadow-lg hover:scale-110 transition-transform duration-700">
              <div className="flex items-center justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{item.label}</h3>
              <p className="text-gray-600 text-center">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Әлеуметтік желі иконкалары */}
        <div className="flex justify-center space-x-6">
            <a href="https://wa.me/77778882244" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-600 hover:scale-125 transition-all duration-700">
            <WhatsAppIcon style={{ fontSize: 40 }} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-600 hover:scale-125 transition-all duration-700">
            <InstagramIcon style={{ fontSize: 40 }} />
          </a>
          <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-500 hover:scale-125 transition-all duration-700">
            <TelegramIcon style={{ fontSize: 40 }} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactCards;
