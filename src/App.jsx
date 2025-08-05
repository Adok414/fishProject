import { useEffect, useState } from 'react'

import './App.css'
import Contacts from './components/Contacts'
import AkilKenes from './components/AkilKenes'
import bgImage from './images/2.jpg';
import FishCard from './components/FishCard';
import axios from 'axios';
import Header from './components/Header';

function App() {

  const [fishes, setFish] = useState([]);
  const [cartIds, setCartIds] = useState([]);

useEffect(() => {
  axios.get("http://localhost:3000/fish")
  .then(res => setFish(res.data))
  .catch(err => alert(err.message));
}, []);




  return (
    <>
    
      {/* ВЕСЬ КОНТЕНТ ОБЁРНУТ В ОДИН БЛОК С ФОНОМ */}
      <div
  className="bg-cover bg-top bg-no-repeat min-h-screen"
  style={{
    backgroundImage: `url(${bgImage})`,
    backgroundAttachment: 'fixed',
  }}
>

        {/* Весь остальной контент сайта */}
        <div className="flex flex-col">
          <div id='home' className="flex justify-center items-center py-20 px-4">
            <div className="flex flex-col gap-10 items-center max-w-7xl text-center">
              <h1 className="text-green-800 font-extrabold text-[28px] mb-6">
                Сізді табиғатпен үндестік табатын, <br />
                шынайы демалыс пен балық аулаудың ләззатын сезінуге шақырамыз!
              </h1>
              <h4 className="text-red-800 font-extrabold text-[16px] p-4 border-2 rounded-2xl border-white/30 bg-white/5 backdrop-blur-sm hover:scale-110 transition-transform duration-700">
                “Нағыз балықшы – балық үшін емес, сәт үшін қармақ тастайды.”
              </h4>
              <h2 className="text-black font-medium text-[19px] mb-6 mt-4">
                Біздің сайт — тәжірибелі балықшылар мен жаңа бастаушыларға арналған кеңестер, құрал-жабдықтар және сенімді серіктестік орны.
              </h2>
            </div>
          </div>

          <div id='products' className='grid grid-cols-5 gap-5 py-20 px-4 max-md:grid-cols-2'>

            {
              fishes.map(fish => <FishCard key={fish.products_id} fish={fish} cartIds={cartIds} setCartIds={setCartIds} />)
            }

          </div>

          <section id="about" className="bg-transparent py-20 px-6">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-semibold text-blue-800 mb-8">Біз туралы</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6 font-semibold">
                <strong className="text-blue-800 font-semibold">
                  Біз — табиғатпен үндестікте өмір сүретін, балық аулауды жанымен сүйетін жандардың қауымдастығымыз. 
                </strong> <br />
                  Бұл платформа — балық аулауға деген құмарлығы бар әрбір адамға арналған сенімді кеңістік.
              </p>
              <ul className="text-left text-gray-700 text-base list-disc list-inside mb-6 max-w-3xl mx-auto font-semibold">
                <li>Қазақстандағы және әлемдегі балық аулауға лайықты аймақтар туралы білесіз</li>
                <li>Қауіпсіздік пен экологияға жауапты көзқарасты қалыптастырасыз</li>
                <li>Құрал таңдауға, жем дайындауға, ауа райын болжауға арналған кеңестер табасыз</li>
              </ul>
              <p className="text-blue-950 text-lg leading-relaxed italic font-semibold">
                “Біз балық аулауды жай ғана хобби емес, өмір салты деп білеміз.”
              </p>
            </div>
          </section>

          <section id="akilkenes">
            <AkilKenes />
          </section>

          <section id="contacts">
            <Contacts />
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
