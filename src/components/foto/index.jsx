import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import img1 from '../../assets/image/img.17.png'
import img2 from '../../assets/image/img,1.png'
import img3 from '../../assets/image/img,2.png'
import img4 from '../../assets/image/img,3.png'
import img5 from '../../assets/image/img,4.png'
import img6 from '../../assets/image/img,5.png'
import img7 from '../../assets/image/img,6.png'
const Foto = () => {
  return (
    <div>
        <section className="bg-[#ffffff] py-20">
            <div className="hidden xl:block max-w-6xl mx-auto ">
                <div className="text-center mb-12">
                    <p className="text-yellow-500 text-2xl font-medium">
                        фото-отчет
                    </p>
                    <h2 className="text-4xl font-bold text-gray-900 mt-2">
                        Делимся впечатлениями
                    </h2>
                </div>
                <div>
                   <img src={img1} alt="" />
                </div>
                <div className="flex justify-center mt-12">
                    <button className="bg-[#1f4d49] text-white px-8 py-3 rounded-md hover:bg-[#319489] transition">
                        Другие материалы
                    </button>
                </div>
            </div>
            <div className="xl:hidden max-w-5xl mx-42 pb-30">
                <Swiper spaceBetween={20} slidesPerView={1}>
                    <SwiperSlide>
                        <img src={img2} alt="" className="w-full h-full" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img3} alt="" className="w-full h-full" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img4} alt="" className="w-full h-full" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img5} alt="" className="w-full h-full" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img6} alt="" className="w-full h-full" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img7} alt="" className="w-full h-full" />
                    </SwiperSlide>
                </Swiper>
            </div>
            <div className="xl:hidden mx-10">
                <div className="w-290 bg-white rounded-lg shadow-md p-6">
                    <p className="text-yellow-500 text-5xl mb-2">фото-отчет</p>
                    <h2 className="text-7xl font-bold text-gray-800 mb-6 pt-5">
                        Делимся впечатлениями
                    </h2>
                    <label className="block text-5xl text-gray-700 font-medium mb-2 py-10">
                        Введите e-mail адрес
                    </label>
                    <input type="email" placeholder="name@domain.com" className="h-25 text-4xl bg-gray-100 rounded-md px-8 py-3 mt-10 pr-110 outline-none mb-5"/>
                    <button className="text-5xl px-15 bg-[#173F3D] hover:bg-[#123432] text-white font-semibold py-6 mt-10 rounded-md transition">
                        Подписаться на новости
                    </button>
                    <p className="mt-15 text-4xl text-gray-700 leading-6 mb-15">
                        подписываясь на новости, вы автоматически <br /><br /><br /> соглашаетесь с{" "}
                        <a href="#" className="underline font-medium">
                            условиями обработки <br /><br /><br />
                            персональных данных
                        </a>{" "}
                        и{" "}
                        <a href="#" className="underline font-medium">
                            правилами <br /><br /><br />
                            рекламных рассылок
                        </a>
                    </p>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Foto