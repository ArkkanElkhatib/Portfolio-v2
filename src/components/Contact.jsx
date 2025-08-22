import emailjs from '@emailjs/browser'
import { useRef } from 'react'

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault()

        emailjs
            .sendForm('service_cx5jqdf', 'template_3nhwu2s', form.current, {
                publicKey: 'dKoNYzaz8vIsfeE9T'
            })
            .then(
                () => {
                    alert('Contact request sent successfully!')
                },
                (error) => {
                    alert('Contact request unsuccessful. Form may be out of requests. Please defer to alternative methods of contact below.')
                }
            )
    }

    return (
        <section className='pb-[20vh] lg:pb-[0vh] pt-[4vh] lg:pt-[12vh] mx-auto lg:mx-0 w-[90vw] lg:w-[38vw]' id='contact'>
            <h6
                className='text-2xl font-bold mb-5 italic
                text-purple-400'
            >
                Contact
            </h6>
            <p className='lg:max-w-[70%]
                text-purple-300/90 text-lg mb-12 px-3'>
                If you enjoyed this website, are looking to create/design your own website, or otherwise wish to communicate with me, the contact form below is a great way to get in touch.
            </p>
            <form className='flex flex-col gap-5 group/list text-base lg:text-xl 
                lg:max-w-[70%] px-3'
                ref={form}
                onSubmit={sendEmail}
            >
                <div className='flex justify-between'>
                    <input
                        name='first_name'
                        type='text'
                        className='bg-gray-600 border-none
                        focus:border-none focus:outline-none
                        focus:outline-purple-400 focus:outline
                        border:none px-3 py-1 text-purple-400
                        placeholder:text-purple-400/70 rounded-sm
                        w-[48%] outline outline-purple-500/40'
                        placeholder='First Name...'
                        required
                    />
                    <input
                        name='last_name'
                        type='text'
                        className='bg-gray-600 border-none
                        focus:border-none focus:outline-none
                        focus:outline-purple-400 focus:outline-[1px]
                        border:none px-3 py-1 text-purple-400
                        placeholder:text-purple-400/70 rounded-sm
                        w-[48%] outline outline-purple-500/40'
                        placeholder='Last Name...'
                        required
                    />
                </div>
                <div className='flex justify-between'>
                    <input
                        name='email'
                        type='email'
                        className='bg-gray-600 border-none
                        focus:border-none focus:outline-none
                        focus:outline-purple-400 focus:outline-[1px]
                        border:none px-3 py-1 text-purple-400
                        placeholder:text-purple-400/70 rounded-sm
                        w-[48%] outline outline-purple-500/40'
                        placeholder='Email...'
                        required
                    />
                    <input
                        name='tel'
                        type='tel'
                        className='bg-gray-600 border-none
                        focus:border-none focus:outline-none
                        focus:outline-purple-400 focus:outline-[1px]
                        border:none px-3 py-1 text-purple-400
                        placeholder:text-purple-400/70 rounded-sm
                        w-[48%] outline outline-purple-500/40'
                        placeholder='(Opt.) Phone...'
                    />
                </div>
                <div>
                    <textarea
                        name='message'
                        className='bg-gray-600 border-none
                        focus:border-none focus:outline-none
                        focus:outline-purple-400 focus:outline-[1px]
                        border:none px-3 py-1 text-purple-400
                        placeholder:text-purple-400/70 rounded-sm
                        min-w-full min-h-[18ch] outline outline-purple-500/40'
                        placeholder='Message...'
                        required
                    />
                </div>
                <div className='flex justify-center'>
                    <button
                        type='submit'
                        value='Send'
                        className='px-3 py-1 bg-purple-400/25
                        text-purple-400 rounded-md text-xl hover:scale-[1.10]'
                    >
                        Send
                    </button>
                </div>
            </form>
            <div className='lg:w-[70%] mt-10 lg:mt-20
                text-lg text-purple-300/90 px-3'
            >
                If you would prefer to speak with me directly, please reach out to me through either email at&nbsp;
                <a href='mailto:arkkanito@gmail.com' className='text-nowrap'>
                    <i><u>arkkanito@gmail.com</u></i>
                </a>
                &nbsp;or call/text me at&nbsp;
                <a href='tel:+16135011308' className='text-nowrap'>
                    <i><u>(613) 501-1308</u></i>
                </a>
            </div>
        </section>
    )
}

export default Contact;
