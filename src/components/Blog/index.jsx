import React from 'react'
import img1 from '../../assets/image/img.12.png'
import img2 from '../../assets/image/img.15.png'
import img3 from '../../assets/image/img.13.png'
import img4 from '../../assets/image/img.14.png'
import img5 from '../../assets/image/img.16.png'
import img6 from '../../assets/image/img,12.png'
import img7 from '../../assets/image/img,13.png'
import img8 from '../../assets/image/img,14.png'
import img9 from '../../assets/image/img,15.png'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
const Blog = () => {
  return (
    <div>
        <section className="bg-[#ededed] py-20">
            <div className="max-w-6xl mx-auto hidden xl:block">
                <div className="text-center mb-12">
                    <p className="text-yellow-500 text-2xl font-medium">
                        делимся впечатлениями
                    </p>
                    <h2 className="text-4xl font-bold text-gray-900 mt-2">
                        Блог о путешествиях
                    </h2>
                </div>
                <div className='grid grid-flow-col grid-rows-2'>
                    <div className=" gap-6">
                        <div className="w-135 h-70 bg-white rounded-xl p-4 shadow-sm flex gap-4">
                            <img src={img1} alt="" className=" object-cover rounded-lg"/>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <a href="" className="text-xl font-bold text-gray-900 mb-3 hover:underline">
                                        Красивая Италия, какая <br />
                                        она в реальности?
                                    </a>
                                    <p className="text-sm text-gray-600 leading-relaxed pt-5">
                                        Для современного мира базовый вектор <br />
                                        развития предполагает независимые <br />
                                        способы реализации соответствующих <br />
                                        условий активизации.
                                    </p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-yellow-500 text-sm font-medium">
                                        01/04/2023
                                    </span>
                                    <button className="text-[#1f4d49] font-semibold text-sm hover:underline">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" gap-6 pt-4">
                        <div className="w-135 h-70 bg-white rounded-xl p-4 shadow-sm flex gap-4">
                            <img src={img2} alt="" className=" object-cover rounded-lg"/>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <a href="" className="text-xl font-bold text-gray-900 mb-3 hover:underline">
                                        Как подготовиться к <br />
                                        путешествию в <br />
                                        одиночку? 
                                    </a>
                                    <p className="text-sm text-gray-600 leading-relaxed pt-5">
                                        Для современного мира базовый вектор <br />
                                        развития предполагает.
                                    </p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-yellow-500 text-sm font-medium">
                                        01/04/2023
                                    </span>
                                    <button className="text-[#1f4d49] font-semibold text-sm hover:underline">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" gap-6">
                        <div className="w-140 h-70 bg-white rounded-xl p-4 shadow-sm flex gap-4">
                            <img src={img3} alt="" className=" object-cover rounded-lg"/>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <a href="" className="text-xl font-bold text-gray-900 mb-3 hover:underline">
                                        Долой сомнения! Весь <br />
                                        мир открыт для вас!
                                    </a>
                                    <img src={img4} alt="" className='pt-5' />
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-yellow-500 text-sm font-medium">
                                        01/04/2023
                                    </span>
                                    <button className="text-[#1f4d49] font-semibold text-sm hover:underline">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=" gap-6 pt-4">
                        <div className="w-140 h-70 bg-white rounded-xl p-4 shadow-sm flex gap-4">
                            <img src={img5} alt="" className=" object-cover rounded-lg"/>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <a href="" className="text-xl font-bold text-gray-900 mb-3 hover:underline">
                                        Индия ... летим?
                                    </a>
                                    <p className="text-sm text-gray-600 leading-relaxed pt-5">
                                        Для современного мира базовый.
                                    </p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-yellow-500 text-sm font-medium">
                                        01/04/2023
                                    </span>
                                    <button className="text-[#1f4d49] font-semibold text-sm hover:underline">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center mt-12">
                    <button className="bg-[#1f4d49] text-white px-8 py-3 rounded-md hover:bg-[#319489] transition">
                        Другие материалы
                    </button>
                </div>
            </div>
            <div className='xl:hidden'>
                <div className="text-center mb-12">
                    <p className="text-yellow-500 text-5xl font-medium">
                        делимся впечатлениями
                    </p>
                    <h2 className="text-7xl font-bold text-gray-900 mt-2">
                        Блог о путешествиях
                    </h2>
                </div>
                <Swiper spaceBetween={20} slidesPerView={1}>
                    <SwiperSlide>
                        <div className="w-230 h-410 bg-gray-100 rounded-2xl overflow-hidden shadow-sm mx-45 ">
                            <img src={img6} alt="" className="w-230 object-cover rounded-xl"/>
                            <div className="mt-20 px-15">
                                <h2 className="text-6xl font-bold text-gray-800 leading-7">
                                    Красивая Италия, какая <br /><br /><br />
                                    она в реальности?
                                </h2>
                                <p className="mt-4 text-gray-600 text-[43px] leading-7 pt-10">
                                    Для современного мира базовый <br /><br />
                                    вектор развития предполагает <br /><br />
                                    независимые способы реализации <br /><br />
                                    соответствующих условий <br /><br />активизации...
                                </p>
                                <div className="flex items-center justify-between mt-6 pt-25">
                                    <span className="text-[45px] text-yellow-500 font-semibold">
                                        01/04/2023
                                    </span>
                                    <button className="text-[44px] uppercase font-semibold text-slate-600 hover:text-slate-800 transition">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-230 h-410 bg-gray-100 rounded-2xl overflow-hidden shadow-sm mx-45 ">
                            <img src={img7} alt="" className="w-230 object-cover rounded-xl"/>
                            <div className="mt-20 px-15">
                                <h2 className="text-6xl font-bold text-gray-800 leading-7">
                                    Долой сомнения! Весь <br /><br /><br />
                                    мир открыт для вас!
                                </h2>
                                <p className="mt-4 text-gray-600 text-[43px] leading-7 pt-10">
                                    Для современного мира базовый <br /><br />
                                    вектор развития предполагает <br /><br />
                                    независимые способы реализации <br /><br />
                                    соответствующих условий <br /><br />
                                    активизации...
                                </p>
                                <div className="flex items-center justify-between mt-6 pt-25">
                                    <span className="text-[45px] text-yellow-500 font-semibold">
                                        01/04/2023
                                    </span>
                                    <button className="text-[44px] uppercase font-semibold text-slate-600 hover:text-slate-800 transition">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-230 h-410 bg-gray-100 rounded-2xl overflow-hidden shadow-sm mx-45 ">
                            <img src={img8} alt="" className="w-230 object-cover rounded-xl"/>
                            <div className="mt-20 px-15">
                                <h2 className="text-6xl font-bold text-gray-800 leading-7">
                                    Как подготовиться к <br /><br /><br />
                                    путешествию в <br /><br /><br />
                                    одиночку?
                                </h2>
                                <p className="mt-4 text-gray-600 text-[43px] leading-7 pt-10">
                                    Для современного мира базовый <br /><br />
                                    вектор развития предполагает неза...
                                </p>
                                <div className="flex items-center justify-between mt-6 pt-25">
                                    <span className="text-[45px] text-yellow-500 font-semibold">
                                        01/04/2023
                                    </span>
                                    <button className="text-[44px] uppercase font-semibold text-slate-600 hover:text-slate-800 transition">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-230 h-410 bg-gray-100 rounded-2xl overflow-hidden shadow-sm mx-45 ">
                            <img src={img9} alt="" className="w-230 object-cover rounded-xl"/>
                            <div className="mt-20 px-15">
                                <h2 className="text-6xl font-bold text-gray-800 leading-7">
                                    Индия ... летим?
                                </h2>
                                <p className="mt-4 text-gray-600 text-[43px] leading-7 pt-10">
                                    Для современного мира базовый <br /><br />
                                    вектор развития предполагает <br /><br />
                                    независимые способы реализации <br /><br />
                                    соответствующих условий <br /><br />
                                    активизации.
                                </p>
                                <div className="flex items-center justify-between mt-6 pt-25">
                                    <span className="text-[45px] text-yellow-500 font-semibold">
                                        01/04/2023
                                    </span>
                                    <button className="text-[44px] uppercase font-semibold text-slate-600 hover:text-slate-800 transition">
                                        читать статью
                                    </button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    
                </Swiper>
                    
            </div>
            
        </section>
    </div>
  )
}

export default Blog