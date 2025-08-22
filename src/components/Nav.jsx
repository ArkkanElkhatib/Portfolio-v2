import { Briefcase, FileText, FolderGit2, Github, Home, Linkedin, Phone } from "lucide-react";
import Dev from '../data/images/dev.png'

const Nav = () => {
    const socialsIconSize = 36
    const navIconSize = 50

    return (
        <header className='px-[4vw] lg:px-[0vw] lg:min-w-[25vw]'>
            <div className='lg:w-auto lg:sticky min-h-screen lg:top-0 py-[12vh] pb-[2vh] lg:flex lg:flex-col justify-between mx-auto'>
                <div className='lg:flex lg:flex-col text-left lg:w-max'>
                    <h1 className='text-4xl lg:text-6xl lg:mb-3 font-bold text-transparent bg-clip-text
                        bg-gradient-to-br from-purple-700 to-purple-500'>
                        Arkkan El-Khatib
                    </h1>
                    <h2 className='text-3xl text-gray-300 mb-2'>
                        Software Developer
                    </h2>
                    <h3 className='text-2xl text-gray-400 mb-8 duration-300'>
                        Full Stack Web and API Development
                    </h3>
                    <div className='flex gap-5 mx-auto text-gray-400'>
                        <a
                            href='https://github.com/arkkanelkhatib'
                            className='hover:text-white/90 border 
                            border-transparent hover:border-white/90
                            duration-150 p-1 rounded-md'
                        >
                            <Github size={socialsIconSize} />
                        </a>
                        <a
                            href='https://www.linkedin.com/in/arkkan-el'
                            className='hover:text-white/90 border 
                            border-transparent hover:border-white/90
                            duration-150 p-1 rounded-md'
                        >
                            <Linkedin size={socialsIconSize} />
                        </a>
                        <a
                            href='/Arkkan_El-Khatib_Resume.pdf'
                            className='hover:text-white/90 border 
                            border-transparent hover:border-white/90
                            duration-150 p-1 rounded-md'
                        >
                            <FileText size={socialsIconSize} />
                        </a>
                    </div>
                    <div className='block lg:hidden mt-5
                        drop-shadow-md drop-shadow-purple-300 overflow-visible'>
                        <img
                            id='dev'
                            src={Dev}
                        />
                    </div>
                </div>
                <nav className='hidden lg:flex lg:justify-center text-center'>
                    <div className='px-5 py-3 w-fit lg:w-fit bg-purple-800/80 
                        rounded-lg'>
                        <div className='flex group/list gap-[50px]'>
                            {/*
                            <button
                                className='opacity-60 group-hover/list:opacity-30 hover:cursor-pointer hover:!opacity-100  hover:!scale-[1.00] duration-150 hover:text-purple-200'
                                onClick={() => {
                                    window.scrollTo(0, 0)
                                }}
                            >
                                <Home
                                    size={navIconSize}
                                />
                            </button>
                            */}
                            <a
                                className='opacity-60 group-hover/list:opacity-30 
                                hover:cursor-pointer hover:!opacity-100  
                                hover:!scale-[1.00] duration-150 
                                hover:text-purple-200'
                                href='#experience'
                            >
                                <Briefcase
                                    size={navIconSize}

                                />
                            </a>
                            <a
                                className='opacity-60 group-hover/list:opacity-30 hover:cursor-pointer hover:!opacity-100 hover:!scale-[1.00] duration-150 hover:text-purple-200'
                                href='#projects'
                            >
                                <FolderGit2
                                    size={navIconSize}
                                />
                            </a>
                            <a
                                className='opacity-60 group-hover/list:opacity-30 hover:cursor-pointer hover:!opacity-100  hover:!scale-[1.00] duration-150 hover:text-purple-200'
                                href='#contact'
                            >
                                <Phone
                                    size={navIconSize}
                                />
                            </a>
                        </div>
                    </div >
                </nav >
            </div >
        </header >
    )
}

export default Nav;
