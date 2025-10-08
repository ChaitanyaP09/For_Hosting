import React from 'react'
import { social } from '../data'
import image from '../assets/1.jpg'
const Contacts = () => {
  return (
    <section id='contact' className='relative bg-blue-950 text-white min-h-[700px] section '>
        <div className="absolute inset-0 z-0 opacity-10">
            <img
                src={image}
                alt="Background"
                className="w-full h-full object-cover"
                />
        </div>
      <div className='relative z-10 text-white container mx-auto pt-10'>
        <h2 className='text-5xl font-sans font-extrabold mb-4 mt-4 text-center'>Contact Us</h2>
        
        <p className='max-w-[540px] mx-auto px-6 lg:px-0 mb-[64px] text-center'>
        "We welcome your inquiries and feedback. Whether you need legal assistance, have questions about our services, or wish to discuss your case, please feel free to send us a message below. Our team at the firm is here to assist you."
        </p>

        <form className='px-8 lg:px-0 max-w-[600px] mx-auto flex flex-col space-y-6 mb-[46px]'>
          
          {/* --- HORIZONTAL NAME AND EMAIL FIELDS --- */}
          <div className='flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6'>
            <input 
              className='w-full md:w-1/2 px-4 py-3 rounded-lg text-black' 
              placeholder='Full Name' 
              type="text" 
            />
            <input 
              className='w-full md:w-1/2 px-4 py-3 rounded-lg text-black' 
              placeholder='Email Address' 
              type="email" 
            />
          </div>
          {/* -------------------------------------- */}

          <textarea 
            className='w-full px-4 py-3 rounded-lg h-32 resize-none text-black' 
            placeholder='Message'
          ></textarea>
          <button className='bg-yellow-500 btn bg-accent hover:bg-accent-hover transition-all text-white px-6 py-3 rounded-lg'>
            Send Message
          </button>
        </form>

        <div className="absolute inset-0 z-0 opacity-10">
        <img
          src={image}
          alt="Background"
          className="w-full h-full object-cover filter blur-sm"
        />
        </div>

      </div>
    </section>
  )
}

export default Contacts