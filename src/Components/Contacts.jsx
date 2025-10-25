import React, { useState } from 'react';
import image from '../assets/1.jpg';

const Contacts = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('entry.216492282', name);    // Full Name entry ID
    formData.append('entry.271336670', email);   // Email entry ID
    formData.append('entry.882036468', message); // Message entry ID

    fetch('https://docs.google.com/forms/d/e/1FAIpQLScJ09RKtCbFw2DiZr3xqZ3Bacn6zhm5u0Bbh0H00E_HJO1YTA/formResponse', {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    })
    .then(() => {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    })
    .catch((error) => {
      console.error('Error submitting form:', error);
    });
  };

  return (
    <section id='contact' className='relative bg-blue-950 text-white min-h-[700px] section'>
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src={image} alt="Background" className="w-full h-full object-cover filter blur-sm" />
      </div>

      <div className='relative z-10 container mx-auto pt-10 text-white'>
        <h2 className='text-5xl font-brand uppercase mb-4 mt-4 text-center'>Contact Us</h2>
        <p className='max-w-[540px] mx-auto px-6 lg:px-0 mb-[64px] text-center font-body'>
          "We welcome your inquiries and feedback. Whether you need legal assistance, have questions about our services, or wish to discuss your case, please feel free to send us a message below."
        </p>

        {submitted && (
          <div className="mb-6 p-4 bg-green-500 text-white rounded font-body  text-center">
            Thank you! Your message has been sent.
          </div>
        )}

        <form 
          onSubmit={handleSubmit}
          className='px-8 lg:px-0 max-w-[600px] mx-auto flex flex-col space-y-6 mb-[46px]'
        >
          <div className='flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6'>
            <input 
              name="entry.216492282"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Full Name' 
              type="text" 
              required
              className='w-full md:w-1/2 px-4 py-3 rounded-lg text-black' 
            />
            <input 
              name="entry.271336670"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Email Address' 
              type="email" 
              required
              className='w-full md:w-1/2 px-4 py-3 rounded-lg text-black' 
            />
          </div>

          <textarea 
            name="entry.882036468"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder='Message' 
            required
            className='w-full px-4 py-3 rounded-lg h-32 resize-none text-black' 
          ></textarea>

          <button 
            type="submit"
            className='bg-yellow-500 btn bg-accent hover:bg-accent-hover transition-all text-white px-6 py-3 rounded-lg'
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contacts;
