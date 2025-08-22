import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data'
import Arkscale from '../data/images/arkscale.jpg'

const Projects = () => {
    return (
        <section className='w-[90vw] pt-[4vh] lg:pt-[12vh] mx-auto lg:mx-0 w-[85vw] lg:w-[38vw]' id='projects'>
            <h6
                className='text-2xl font-bold mb-5 italic
                text-purple-400'
            >
                Projects
            </h6>
            <div className='flex flex-col gap-5 group/list'>
                {projects.map((item, index) => {
                    if (item.deployed) {
                        return (
                            <a href={item.href}
                                target={'_blank'}
                                key={index}
                                className='hover:bg-purple-200/5 py-3 px-2 lg:px-5 
                        hover:text-purple-400 rounded-md justify-between 
                        gap-2 lg:gap-10 backdrop-blue-md text-white/70 
                        hover:!opacity-100 group-hover/list:opacity-50 
                        flex flex-col lg:flex-row bg-purple-200/5 lg:bg-transparent'
                            >
                                <div className='min-w-[10vw] max-w-[10vw] hidden lg:flex flex-col justify-center'>
                                    <img src={item.image}
                                        className='opacity-70'
                                    />
                                </div>
                                <div>
                                    <div className='flex text-lg font-bold gap-1 relative
                                        text-purple-400 lg:text-white/70 text-left'>
                                        {item.domain &&
                                            <h6>
                                                {item.title} &bull; {item.href}
                                            </h6>
                                        }
                                        {!item.domain &&
                                            <h6>
                                                {item.title} &bull; GCP Deployed
                                            </h6>
                                        }
                                        <ArrowUpRight size={15}
                                            className='absolute top-0 right-0'
                                        />
                                    </div>
                                    <p className='text-sm lg:text-base text-white/50 mb-3 lg:mb-2 text-left'>
                                        {item.desc}
                                    </p>
                                    <div className='flex flex-wrap gap-3 font-bold
                                text-purple-400 text-sm lg:text-base'>
                                        {item.tech.map((item, index) => (
                                            <span
                                                key={index}
                                                className='px-2 py-px 
                                    bg-purple-400/25 rounded-md'>
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </a>
                        )
                    } else {
                        return (
                            <button
                                key={index}
                                className='hover:bg-purple-200/5 py-3 px-2 lg:px-5 
                        hover:text-purple-400 rounded-md justify-between 
                        gap-2 lg:gap-10 backdrop-blue-md text-white/70 
                        hover:!opacity-100 group-hover/list:opacity-50 
                        flex flex-col lg:flex-row bg-purple-200/5 lg:bg-transparent'
                                onClick={() => alert('Website is not currently deployed')}
                            >
                                <div className='min-w-[10vw] max-w-[10vw] lg:flex flex-col justify-center hidden'>
                                    <img src={item.image}
                                        className='opacity-70'
                                    />
                                </div>
                                <div>
                                    <div className='flex text-lg font-bold gap-1 relative
                                        text-purple-400 lg:text-white/70 text-left'>
                                        <h6 className='flex flex-col'>
                                            <span>
                                                {item.title}
                                            </span>
                                            <span>
                                                Not Deployed
                                            </span>
                                        </h6>
                                        {item.domain &&
                                            <ArrowUpRight size={15} />
                                        }
                                    </div>
                                    <p className='text-sm lg:text-base text-white/50 mb-3 lg:mb-2 text-left'>
                                        {item.desc}
                                    </p>
                                    <div className='flex flex-wrap gap-3 font-bold
                                text-purple-400 text-sm lg:text-base'>
                                        {item.tech.map((item, index) => (
                                            <span
                                                key={index}
                                                className='px-2 py-px
                                    bg-purple-400/25 rounded-md'>
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </button>
                        )
                    }
                })}
            </div>
        </section>
    )
}

export default Projects;
