import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTelegram, faVk, faPinterest, faSkype } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <div>
      <footer>
        <div className="hidden xl:block bg-[#0f4a49] text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Компания «РумТибет»
                </h3>
                <p className="text-sm text-gray-300 leading-6 mb-8">
                  Его корни уходят в один фрагмент классической латыни 45 года
                  н.э., то есть более двух тысячелетий назад. Ричард МакКлинток,
                  профессор латыни из колледжа Hampden-Sydney.
                </p>
                <div className="flex gap-6 text-sm mb-8">
                  <a href="#" className="border-b border-gray-400 hover:text-yellow-400">
                    info@domain.com
                  </a>
                  <a href="#" className="border-b border-gray-400 hover:text-yellow-400">
                    +7 (123) 456-78-90
                  </a>
                </div>
                <div className="flex gap-4">
                  <a href="" className="w-10 h-10 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faTelegram} />
                  </a>
                  <a href="" className="w-10 h-10 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faVk} />
                  </a>
                  <a href="" className="w-10 h-10 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faPinterest} />
                  </a>
                  <a href="" className="w-10 h-10 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faSkype} />
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6">Наши услуги</h3>
                <ul className="space-y-4 text-sm">
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Прогулки в горы летом</a></li>
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Зимние походы в горы</a></li>
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Посещение храмов в горах</a></li>
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Экстремальные виды туризма</a></li>
                  <div>
                    <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Походы в джунглях Амазонии</a>
                    <span className="text-ms bg-white text-black px-2 py-1 rounded ml-5 font-bold hover:bg-[#219595]">
                      new
                    </span>
                  </li></div>  
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Поездка в Африку</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6">
                  Важно для путешествий
                </h3>
                <ul className="space-y-4 text-sm text-gray-300">
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Как собрать в долгий поход?</a></li>
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Жизненно важные предметы для <br />похода</a></li>
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Медицинская страховка, гарантии <br />безопасности</a></li>
                  <li><a href="" className=' hover:underline hover:text-yellow-400 transition-colors'>› Если вы врач - загляните сюда</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="bg-[#141021]">
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
              <p>ИП Константинопольский К.К., 2023</p>
              <a href="#" className="underline hover:text-yellow-400 transition">
                Политика обработки персональных данных
              </a>
            </div>
          </div>
        </div>
        <div className="xl:hidden bg-[#143f3f] text-white">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 xl:grid-cols-2 xl:grid-cols-3 gap-12">
              <div>
                <h3 className="text-6xl font-semibold mb-4 pb-10">
                  Компания «Румбилет»
                </h3>
                <div className='block'>
                  <p className="text-4xl text-gray-300 leading-7 mb-8">
                    Его корни уходят в один фрагмент классической <br /><br />
                    латыни 45 года н.э., то есть более двух <br /><br />
                    тысячелетий назад. Ричард МакКлинток, <br /><br />
                    профессор латыни из колледжа Hampden-Sydney.
                  </p>
                  <div className=" mb-6">
                    <a href="" className="text-3xl border-b border-gray-400 hover:text-yellow-400 transition-colors mr-15">
                      info@domain.com
                    </a>
                    <a href="" className="text-3xl border-b border-gray-400 hover:text-yellow-400 transition-colors">
                      +7 (123) 456-78-90
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <a href="" className="w-15 h-15 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faTelegram} />
                  </a>
                  <a href="" className="w-15 h-15 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faVk} />
                  </a>
                  <a href="" className="w-15 h-15 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faPinterest} />
                  </a>
                  <a href="" className="w-15 h-15 rounded-full bg-white text-[#143f3f] flex items-center justify-center hover:bg-yellow-400 transition-colors">
                    <FontAwesomeIcon icon={faSkype} />
                  </a>
                </div>
              </div>
              <div className='block'>
                <h3 className="text-4xl font-semibold mb-6">
                  Наши услуги
                </h3>
                <ul className="space-y-4 gap-10 text-sm cursor-pointer">
                  <li className="text-3xl hover:underline hover:text-yellow-400 transition-colors">› Прогулки в горы летом</li>
                  <li className="text-3xl hover:underline hover:text-yellow-400 transition-colors">› Зимние походы в горы</li>
                  <li className="text-3xl hover:underline hover:text-yellow-400 transition-colors">› Посещение храмов в горах</li>
                  <li className="text-3xl hover:underline hover:text-yellow-400 transition-colors">› Экстремальные виды туризма</li>
                  <div className='flex'>
                    <li className="flex text-3xl items-center gap-2 hover:text-yellow-400 hover:underline transition-colors">
                      › Походы в других странах
                    </li>
                    <span className="text-2xl bg-white text-black px-4 py-1 rounded ml-5 font-bold hover:bg-[#219595]">
                      new
                    </span>
                  </div>
                  <li className="text-3xl hover:underline hover:text-yellow-400 transition-colors">› Поездка в Африку</li>
                </ul>
              </div>
              <div className='block'>
                <h3 className="text-4xl font-semibold mb-6">
                  Важно для путешествий
                </h3>
                <ul className="space-y-4 text-sm cursor-pointer">
                  <li className="text-3xl hover:underline hover:text-yellow-400">› Как собрать в долгий поход?</li>
                  <li className="text-3xl hover:underline hover:text-yellow-400">› Жизненно важные предметы для похода</li>
                  <li className="text-3xl hover:underline hover:text-yellow-400">› Медицинская страховка, гарантии безопасности</li>
                  <li className="text-3xl hover:underline hover:text-yellow-400">› Если вы врач — загляните сюда</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="bg-[#120d1d] py-4">
            <div className="max-w-7xl mx-auto px-40 py-10 justify-between items-center gap-4 text-gray-300">
              <p className='text-4xl px-20'>
                ИП Константинопольский К.К., 2023Microsoft.QuickAction.MobileHotspot
              </p>
              <a href="#" className="text-4xl hover:text-white hover:underline transition-colors">
                Политика обработки персональных данных
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;