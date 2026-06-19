import React from 'react';
import Navbar from './Navbar';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
    return (
        <header className='relative z-20 mx-auto max-w-[1300px] w-11/12'>
            <Image src="/assets/light.png" alt="light" width={643} height={639} className='absolute top-0 left-0 z-10' />
            <Navbar />

            <div className="py-[80px]">
                <div className="flex items-center justify-center">
                    <div className='lg:w-[750px]'>
                        <div className="flex justify-center">
                            <div className='rounded-[53px] w-fit border border-[#FFFFFF1A] py-2 px-2.5 text-white text-center lg:text-left text-xs lg:text-sm bg-[#FFFFFF1A] flex items-center space-x-2.5'>
                                <Image src="/assets/focus-ball.png" width={12} height={12} alt="focus ball" className='animate-pulse' />

                                <span>Trusted by Founders and Business Owners Worldwide</span>
                            </div>
                        </div>

                        <h1 className='mt-4 font-semibold text-center text-[40px] lg:text-[56px] leading-[44px] lg:leading-[70px] text-[#fafafa]'>
                            Join Our Venture Building Program 2.0
                        </h1>

                        <p className="mt-2 text-center text-[#FAFAFAD9] text-base lg:text-[22px] leading-[28px] lg:leading-[35px] font-medium">
                            Are you an innovator with a groundbreaking idea or already running a business that needs support to grow faster? Our Venture Building Program is designed to help you launch a new idea or grow an existing business into something greater.
                        </p>

                        <div className='mt-6 flex items-center justify-center'>
                            <Link href="#contact">
                                <button className="w-fit h-fit text-sm lg:text-base bg-[linear-gradient(to_right,_#477bff,_#2b4a99)] rounded-[12px] from-[#477bff] to-[#2b4a99] flex items-center space-x-2 px-5 py-[14.5px] text-white ">
                                    <span>Apply Now</span>

                                    <Image src="/assets/arrow-right.png" alt="arrow right" width={24} height={24} />
                                </button>
                            </Link>
                        </div>

                        <div className='mt-16 flex items-center justify-center space-x-2'>
                            <Image src="/assets/reviews.png" alt="reviewers" width={80} height={32} />
                            <span className='text-[#FAFAFAD9] text-sm lg:text-[22px] leading-[35px] font-medium'>
                                10+ reviews (4.9 of 5)
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Hero