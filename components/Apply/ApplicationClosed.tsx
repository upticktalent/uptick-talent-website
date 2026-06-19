import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Button from '../Button';
import Link from 'next/link';

const ApplicationClosed = () => {
    return (
        <div>
            <Navbar />
            <section className='h-screen flex justify-center items-center '>
                <div>                    
                    <h1 className='mt-6 font-medium text-center text-[40px] '>Application Closed</h1>
                    <p className='text-2xl mt-2'>Thank you for your interest. The application period has now ended!</p>

                    <Link href="/" className='flex justify-center mt-4'>
                        <Button type='button' text={"Back to home"} secondary={true} />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default ApplicationClosed