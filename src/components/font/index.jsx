import React from 'react'

import img1 from '../../assets/image/img.5.png'
import img2 from '../../assets/image/img.6.png'
import img3 from '../../assets/image/img.7.png'
import img4 from '../../assets/image/img.4.png'
import img5 from '../../assets/image/img.8.png'
const Font = () => {
  return (
    <div>
        <section className="bg-[#ededed] py-30 ">
            <div className="w-full xl:max-w-280 mx-auto">
                <div className="xl:grid md:grid-cols-2 items-center gap-7 px-20">
                    <div>
                        <p className="block xl:hidden text-amber-300 uppercase tracking-widest text-4xl pb-10">
                            наше предложение
                        </p>
                        <p className="hidden xl:flex text-amber-300 uppercase tracking-widest text-sm pb-10">
                            наше предложение
                        </p>
                        <h2 className="hidden xl:flex text-3xl font-bold text-gray-900 leading-tight">
                            Лучшие программы для тебя
                        </h2>
                        <p className="hidden xl:flex text-gray-600 leading-8 pt-10">
                            Его корни уходят в один фрагмент классической латыни 45 года <br />
                            н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, <br />
                            профессор латыни из колледжа.
                        </p>
                        <div className='flex pt-10'>
                            <img src={img1} alt="" className='w-15 h-15 hidden xl:flex  ' />
                            <div>
                                <h2 className='font-bold hidden xl:flex '>
                                    Опытный гид
                                </h2>
                                <p className='text-sm text-slate-600 hidden xl:flex '>
                                    Для современного мира базовый вектор развития предполагает <br />
                                    независимые способы реализации соответствующих условий активизации.
                                </p>
                            </div>
                        </div>
                        <div className='hidden xl:flex  pt-10'>
                            <img src={img2} alt="" className='w-15 h-15 hidden xl:flex ' />
                            <div>
                                <h2 className='font-bold hidden xl:flex '>
                                    Безопасный поход
                                </h2>
                                <p className='text-sm text-slate-600 hidden xl:flex '>
                                    Для современного мира базовый вектор развития предполагает <br />
                                    независимые способы реализации соответствующих условий активизации.
                                </p>
                            </div>
                        </div>
                        <div className='pt-10 hidden xl:flex '>
                            <img src={img3} alt="" className='w-15 h-15 hidden xl:flex ' />
                            <div>
                                <h2 className='font-bold hidden xl:flex '>
                                    Лояльные цены
                                </h2>
                                <p className='text-sm text-slate-600 hidden xl:flex '>
                                    Для современного мира базовый вектор развития предполагает <br />
                                    независимые способы реализации соответствующих условий активизации.
                                </p>
                            </div>
                        </div>
                        <img src={img4} alt="" className='block xl:hidden w-250 h-400' />
                        <div className='pt-10'>
                            <button className="bg-teal-900 hover:bg-teal-600 text-white px-8 py-3 rounded-md transition hidden xl:flex">
                                Стоимость программ
                            </button>
                            <button className="block xl:hidden bg-teal-900 hover:bg-teal-600 text-white text-4xl mx-60 px-15 py-6 rounded-md transition ">
                                Стоимость программ
                            </button>
                        </div>
                    </div>
                    <div className='hidden xl:flex'>
                        <img src={img5} alt="" />
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Font