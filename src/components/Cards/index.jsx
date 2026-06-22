import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import img1 from '../../assets/image/img.9.png'
import img2 from '../../assets/image/img.10.png'
import img3 from '../../assets/image/img.11.png'
import img4 from '../../assets/image/img.9.png'
import img5 from '../../assets/image/img.10.png'
import img6 from '../../assets/image/img.11.png'

const Cards = () => {
  return (
    <div>
      <section>
        <div className="bg-[#ffffff] py-20 hidden xl:block">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-yellow-500 text-2xl">
                по версии отдыхающих
              </p>
              <h2 className="text-4xl font-bold text-[#18121E] mt-2">
                Популярные направления
              </h2>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="relative w-85 h-115 overflow-hidden shadow-xl">
                <img src={img1} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500"/>
              </div>
              <div className="relative w-85 h-115 overflow-hidden shadow-xl">
                <img src={img2} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500"/>
              </div>
              <div className="relative w-85 h-115 overflow-hidden shadow-xl">
                <img src={img3} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500"/>
              </div>
            </div>
            <div className="flex justify-center mt-12">
              <button className="bg-[#1F4D49] text-white px-8 py-3 rounded-md hover:bg-[#319489] transition">
                Рейтинг направлений
              </button>
            </div>
          </div>
        </div>
        <div className="bg-white py-16 xl:hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-yellow-500 text-5xl pt-10">
                по версии отдыхающих
              </p>
              <h2 className="text-7xl font-bold text-[#18121E] mt-2">
                Популярные направления
              </h2>
            </div>
            <div className="max-w-5xl mx-auto pb-30">
              <Swiper spaceBetween={20} slidesPerView={1}>
                <SwiperSlide>
                  <img src={img4} alt="" className="w-full h-335 object-cover p-10 rounded-xl"/>
                </SwiperSlide>
                <SwiperSlide>
                  <img src={img5} alt="" className="w-full h-335 object-cover p-10 rounded-xl"/>
                </SwiperSlide>
                <SwiperSlide>
                  <img src={img6} alt="" className="w-full h-335 object-cover p-10 rounded-xl"/>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cards