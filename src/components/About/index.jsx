import React from 'react'
import img2 from '../../assets/image/img.2.png'
import img3 from '../../assets/image/img.3.png'

const About = () => {
  return (
    <div>
        <section className="bg-[#ffffff] py-24">
            <div className="max-w-7xl mx-auto ">
                <div className="flex items-center flex-row-reverse">
                    <div className="relative flex justify-center order-2 xl:order-1">
                        <img src={img2} alt="" className="w-115 h-135 hidden xl:flex"/>
                        <img src={img3} alt=""className='w-250 h-300 block xl:hidden' />
                    </div>
                    <div className='pt-30 pb-40 pl-20'>
                        <p className="text-amber-300 uppercase tracking-widest text-3xl xl:text-sm mb-4">
                            О нашем походе
                        </p>
                        <h2 className="text-7xl xl:text-3xl font-bold text-gray-900 leading-tight mb-6">
                            Исследуйте все горные массивы
                            <br />
                            мира вместе с нами
                        </h2>
                        <p className="text-gray-600 leading-8 mb-8 hidden xl:flex">
                            Его корни уходят в один фрагмент классической латыни 45 года <br />
                            н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, <br />
                            профессор латыни из колледжа Hampden-Sydney, штат <br />
                            Вирджиния, взял одно из самых странных слов в Lorem Ipsum, <br />
                            "consectetur"и занялся его поисками в классической латинской <br />
                            литературе.
                        </p>
                        <p className="text-gray-600 leading-8 mb-8 text-4xl block xl:hidden">
                            Его корни уходят в один фрагмент <br />
                            классической латыни 45 года н.э., то есть <br />
                            более двух тысячелетий назад. Ричард <br />
                            МакКлинток, профессор латыни из колледжа <br />
                            Hampden-Sydney, штат Вирджиния, взял одно <br />
                            из самых странных слов в Lorem Ipsum, <br />
                            "consectetur"и занялся его поисками в <br />
                            классической латинской литературе.
                        </p>
                        <button className="bg-teal-900 hover:bg-teal-600 text-white px-20 xl:px-6 py-5 xl:py-3 rounded-md transition mt-10 mx-70 ">
                            Программа тура
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default About
