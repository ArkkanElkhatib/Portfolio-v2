import { ArrowUpRight } from "lucide-react";
import { experience } from "../data";

const Experience = () => {
    return (
        <section className='w-[90vw] pt-[4vh] lg:pt-[12vh] mx-auto lg:mx-0 w-[85vw] lg:w-[38vw]' id='experience'>
            <h6
                className='text-2xl font-bold mb-5 italic
                text-purple-400'
            >
                Experience
            </h6>
            <div className='flex flex-col gap-5 group/list'>
                {experience.map((item, index) => (
                    <a href={item.href}
                        key={index}
                        className='hover:bg-purple-200/5 py-3 px-2 lg:px-5 
                        hover:text-purple-400 rounded-md justify-between 
                        gap-2 lg:gap-10 backdrop-blue-md text-white/70 
                        hover:!opacity-100 group-hover/list:opacity-50 
                        flex flex-col lg:flex-row bg-purple-200/5 lg:bg-transparent'
                    >
                        <span className='text-nowrap text-white/70 lg:w-[20%]'>
                            {item.duration}
                        </span>
                        <div className='w-full lg:w-[80%] text-purple-400 lg:text-white/70'>
                            <h5 className='text-lg font-bold'>
                                {item.title}
                            </h5>
                            <div className='flex text-lg font-bold gap-1
                                relative'>
                                <h6>
                                    {item.org}
                                </h6>
                                <ArrowUpRight size={15}
                                    className='absolute top-0 right-0'
                                />
                            </div>
                            <p className='text-sm lg:text-base text-white/50 mb-3 lg:mb-2'>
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
                ))}
            </div>
        </section >
    )
}


export default Experience;
