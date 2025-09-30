
import { useState, useEffect } from 'react'
import NavMobile from './components/NavMobile';
import Nav from "./components/Nav";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function Portfolio() {
    const [bg, setBg] = useState('radial-gradient(600px at 1253px 357px, rgb(58, 14, 79, 150), transparent 100%)')

    const [x, setX] = useState(null)
    const [y, setY] = useState(null)

    useEffect(() => {
        const setFromEvent = (e) => {
            if ('clientX' in e) {
                setX(e.clientX)
                setY(e.clientY)
            }
            setBg(`radial-gradient(600px at ${x + window.scrollX}px ${y + window.scrollY}px, rgba(58, 14, 79, 150), transparent 80%)`)
        }

        window.addEventListener('mousemove', setFromEvent)
        window.addEventListener('scroll', setFromEvent)

        return () => {
            window.removeEventListener('mousemove', setFromEvent)
            window.removeEventListener('scroll', setFromEvent)
        }
    })

    return (
        <>
            <NavMobile />
            <div
                className='
            min-h-screen font-mono'
                style={{
                    background: bg
                }}
            >
                <div className='flex flex-col lg:flex-row justify-between h-full gap-[10vw] lg:px-[14vw]'>
                    <Nav />
                    {/*
                    */}
                    <main
                        className='flex flex-col w-screen'
                    >
                        {/*
                        <About />
                        */}
                        <Experience />
                        <Projects />
                        <Contact />
                    </main>
                </div>
            </div>
        </>
    )
}

export default Portfolio;
