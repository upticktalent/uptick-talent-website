import Features from '@/sections/venturepage/Features';
import ContactForm from '@/sections/venturepage/ContactForm';
import Footer from '@/sections/venturepage/Footer';
import Hero from '@/sections/venturepage/Hero';
import PaymentPlan from '@/sections/venturepage/PaymentPlan';
import Why from '@/sections/venturepage/Why';
import React from 'react'

const page = () => {
  return (
    <main className='bg-black w-full overflow-x-hidden '>
      <section className=' text-white '>
        <Hero />
        <Features />
        <Why />
        <PaymentPlan />
        <ContactForm />
        <Footer />
      </section>
    </main>
  )
}

export default page