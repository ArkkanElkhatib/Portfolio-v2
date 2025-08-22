import '../App.css';
import { experience } from '../data/index.js'
import { useState, useEffect } from 'react'
import { Github, Linkedin, ArrowUpRight } from 'lucide-react';

const Prev = () => {
    const [bg, setBg] = useState('radial-gradient(600px at 1253px 357px, rgba(98, 44, 33, 200), transparent 100%)')

    const [x, setX] = useState(null)
    const [y, setY] = useState(null)

    useEffect(() => {
        const setFromEvent = (e) => {
            if ('clientX' in e) {
                setX(e.clientX)
                setY(e.clientY)
            }
            setBg(`radial-gradient(600px at ${x + window.scrollX}px ${y + window.scrollY}px, rgba(74, 34, 24, 150), transparent 80%)`)
        }

        window.addEventListener('mousemove', setFromEvent)
        window.addEventListener('scroll', setFromEvent)

        return () => {
            window.removeEventListener('mousemove', setFromEvent)
            window.removeEventListener('scroll', setFromEvent)
        }
    })


    return (
        <div
            className='inset-0 z-1 transition duration-300
            absolute h-fit max-w-screen'
            style={{
                background: bg
            }}
        >
            <div className='mx-auto min-h-screen max-w-screen-xl px-12 z-2'>
                <div
                    className='flex justify-between gap-4'>
                    <header className='sticky top-0 h-screen max-h-screen w-[48%] flex flex-col justify-between py-24'>
                        <div>
                            <h1 className='text-5xl font-bold mb-3'>
                                Arkkan El-Khatib
                            </h1>
                            <h2 className='text-xl mb-5'>
                                Full Stack Software Developer
                            </h2>
                            <h4 className='text-base mb-3 w-[30ch] text-gray-300'>
                                I enjoy working in web develpoment and data scraping/cleaning.
                            </h4>
                        </div>
                        <div className='flex w-fit gap-5 group/list'>
                            <a href='https://www.linkedin.com/in/arkkan-el'
                                className='hover:!scale-[1.25] duration-150 backdrop-blue-md
                                    text-gray-300/60 hover:text-orange-500 p-1
                                    group-hover/list:scale-[0.90] hover:bg-gray-300/15 rounded-md'
                            >
                                <Linkedin size={30} />
                            </a>
                            <a href='https://github.com/arkkanelkhatib'
                                className='hover:!scale-[1.25] duration-150 backdrop-blur-md
                                    text-gray-300/60 hover:text-orange-500 p-1
                                    group-hover/list:scale-[0.90] hover:bg-gray-300/15 rounded-md'
                            >
                                <Github size={30} />
                            </a>
                        </div>
                    </header>
                    <div className='w-[55%] text-base/5 text-gray-300 z-3 flex flex-col gap-[10vh] py-24'>
                        <div id="about"
                        >
                            I'm a Software Engineering graduate with a passion for building thoughtful, scalable applications—from web tools that support gaming communities to backend systems that solve real-world challenges. I enjoy working across in both front and backend develoment environments, with experience in technologies like React, Java, Spring Boot, Go, Python, Docker, and cloud platforms such as Google Cloud and Microsoft Azure.
                        </div>
                        <div className='flex flex-col gap-5 z-30 group/list'>
                            {experience.map((item, index) => (
                                <a
                                    href={item.href}
                                    target='_blank'
                                    key={index}
                                    className='flex justify-between text-white
                                        px-8 py-5 rounded-md hover:text-orange-500 z-999
                                    hover:cursor-pointer hover:bg-orange-100/5 backdrop-blur-lg
                                    hover:box-shadow-lg hover:border hover:border-white/5
                                    border border-transparent duration-200
                                    group-hover/list:opacity-50 hover:!opacity-100
                                    '
                                >
                                    <span className='text-gray-300/80'
                                        dangerouslySetInnerHTML={{
                                            __html: item.duration.replace('-', '&mdash;')
                                        }}>
                                    </span>
                                    <div className='flex flex-col gap-2 w-[70%]'>
                                        <h5 className='text-lg font-bold'>
                                            {item.title}
                                        </h5>
                                        <h5 className='text-base font-bold flex'>
                                            <span>
                                                {item.org}
                                            </span>
                                            <div className='h-full relative bottom-0 left-0 ml-1'
                                                onMouseOver={() => {

                                                }}>
                                                <ArrowUpRight size={15}
                                                    className='absolute bottom-[25%]'
                                                />
                                            </div>
                                        </h5>
                                        <p className='text-gray-300 text-sm/5 mb-2'>
                                            {item.desc}
                                        </p>
                                        <div className='flex flex-wrap gap-2'>
                                            {
                                                item.tech.map((t, i) => (
                                                    <div key={i} className='bg-amber-600/20 
                                                px-4 py-1 rounded-3xl text-orange-500 font-bold text-sm'>
                                                        {t}
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}

export default Prev;
