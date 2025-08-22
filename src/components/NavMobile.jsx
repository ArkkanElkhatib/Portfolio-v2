import { Home, Briefcase, FolderGit2, Phone } from 'lucide-react'

const NavMobile = () => {
    const navIconSize = 36;

    return (
        <nav className='fixed lg:hidden text-center w-screen
            bottom-[2vh] flex justify-center z-[100]'>
            <div className='px-5 py-3 w-fit lg:w-fit bg-purple-800 rounded-lg
                '>
                <div className='flex group/list gap-[50px]'>
                    <a
                        className='opacity-60 group-hover/list:opacity-30 hover:cursor-pointer hover:!opacity-100 hover:!scale-[1.00] duration-150 hover:text-purple-200'
                        onClick={() => {
                            window.scrollTo(0, 0)
                        }}
                    >
                        <Home
                            size={navIconSize}
                        />
                    </a>
                    <a
                        className='opacity-60 group-hover/list:opacity-30 hover:cursor-pointer hover:!opacity-100  hover:!scale-[1.00] duration-150 hover:text-purple-200'
                        href='#experience'
                    >
                        <Briefcase
                            size={navIconSize}

                        />
                    </a>
                    <a
                        className='opacity-60 group-hover/list:opacity-30 hover:cursor-pointer hover:!opacity-100  hover:!scale-[1.00] duration-150 hover:text-purple-200'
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
            </div>
        </nav>
    )
}

export default NavMobile;
