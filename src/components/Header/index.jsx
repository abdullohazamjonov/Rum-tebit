import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBarsStaggered, faXmark } from '@fortawesome/free-solid-svg-icons';
import logo from '../../assets/image/logo.svg';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed! w-full z-999 bg-[#a9a9a945]!">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 xl:px-0 py-8">
        <img src={logo} alt="logo" className="w-32 xl:w-24"/>
        <nav className="hidden xl:flex items-center gap-8 text-white text-sm">
          <a href="#" className='opacity-75 hover:opacity-100'>Главная</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Про гида</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Программа тура</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Стоимость</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Блог</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Контакты</a>
        </nav>
        <button className="hidden xl:block bg-[#1A3E3E] text-white  hover:bg-teal-600 px-6 py-3 rounded">
          Консультация
        </button>
        <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden text-white text-3xl">
          <FontAwesomeIcon icon={isOpen ? faXmark : faBarsStaggered} />
        </button>
      </div>
      <div
        className={`xl:hidden fixed inset-0 bg-[#1A3E3E] -z-40 transition-all duration-300 ${ isOpen ? 'opacity-100 visible': 'opacity-0 invisible' }`}>
        <nav className="h-full flex flex-col items-center justify-center gap-8 text-white text-3xl">
          <a href="#" className='opacity-75 hover:opacity-100'>Главная</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Про гида</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Программа тура</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Стоимость</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Блог</a>
          <a href="#" className='opacity-75 hover:opacity-100'>Контакты</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;