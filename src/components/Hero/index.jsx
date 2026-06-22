import React from 'react';

const Hero = () => {
  return (
    <section className="relative z-10 flex items-center min-h-[75vh]">
      <div className="max-w-6xl mx-auto w-full px-6 xl:px-0xl mt-230 xl:mt-100">
        <div className="max-w-4xl">
          <h1 className="text-white text-7xl xl:text-4xl font-bold uppercase leading-tight">
            Насладись прогулкой в горах
            <br />
            с командой единомышленников
          </h1>
          <div className="hidden xl:block mt-10 bg-white/10 backdrop-blur-md rounded-lg p-6">
            <div className="grid grid-cols-4 gap-4">
              <select className="bg-transparent border border-white/40 rounded-md px-4 py-3 text-white">
                <option className="text-black">
                  Локация для тура
                </option>
              </select>
              <input type="date" className="bg-transparent border border-white/40 rounded-md px-4 py-3 text-white"/>
              <select className="bg-transparent border border-white/40 rounded-md px-4 py-3 text-white">
                <option className="text-black">
                  Участники
                </option>
              </select>
              <button className="bg-white text-[#1A3E3E] hover:bg-[#1a3e3e] hover:text-white font-semibold rounded-md">
                Найти программу
              </button>
            </div>
          </div>
          <button className="xl:hidden mt-8 bg-white text-5xl text-[#1A3E3E] hover:bg-[#1a3e3e] hover:text-white px-22 py-10 rounded-lg font-semibold">
            Найти программу
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;