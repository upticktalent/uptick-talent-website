/* eslint-disable react/no-unescaped-entities */
import Image from 'next/image'
import React from 'react'

const Why = () => {
    return (
        <section id="benefits" className='py-20 relative z-20'>
            <Image src="/assets/why1.png" width={392} height={942} alt="background" className='absolute -top-40 right-0 -z-10' />
            <div className='mx-auto max-w-[1300px] w-11/12'>
                <div>
                    <h2 className='font-semibold text-[28px] lg:text-[40px] text-[#fafafa] '>Why Choose us</h2>
                    <p className="lg:w-[520px] mt-2 text-[#FAFAFAD9] text-base lg:text-[20px] leading-[30px] font-medium">
                        Founders and businesses trust us to launch smarter and faster without breaking the bank.
                    </p>
                </div>

                <div className='mt-10 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4'>
                    <div
                        style={{
                            background: "linear-gradient(137.34deg, rgba(20, 20, 23, 0.16) 23.98%, rgba(119, 119, 128, 0.16) 65.73%)",
                            backdropFilter: "blur(11.699999809265137px)",
                            border: "1px solid linear-gradient(81.07deg, #292930 53.33%, rgba(71, 123, 255, 0.05) 93.73%)",
                        }}
                        className="relative lg:flex items-center justify-between py-[40px] px-6 rounded-[24px] p-6"
                    >
                        <Image src="/assets/why-ellipse.png" className="lg:block hidden absolute top-10 right-10" alt="icon" width={109} height={109} />
                        <div className='lg:w-[360px]'>
                            <h3 className='font-semibold text-[24px] text-[#fafafa] mb-2'>
                                Proven Across Industries
                            </h3>
                            <p className="text-[#FAFAFAD9] text-base leading-[25px] font-medium">
                                We've successfully partnered with companies across various sectors, including AI and agriculture.
                            </p>
                        </div>

                        <Image src="/assets/continent.png" alt="continent" width={223} height={208} className='lg:mt-0 mt-2 relative z-10 lg:block' />
                    </div>

                    <div
                        style={{
                            background: "linear-gradient(137.34deg, rgba(20, 20, 23, 0.16) 23.98%, rgba(119, 119, 128, 0.16) 65.73%)",
                            backdropFilter: "blur(11.699999809265137px)",
                            border: "1px solid linear-gradient(81.07deg, #292930 53.33%, rgba(71, 123, 255, 0.05) 93.73%)",
                        }}
                        className="relative lg:flex items-center justify-between py-[40px] px-6 rounded-[24px] p-6"
                    >
                        <Image src="/assets/why-ellipse.png" className="lg:block hidden absolute top-10 right-10" alt="icon" width={109} height={109} />
                        <div className='lg:w-[360px]'>
                            <h3 className='font-semibold text-[24px] text-[#fafafa] mb-2'>
                                Built to Save You Thousands
                            </h3>
                            <p className="text-[#FAFAFAD9] text-base leading-[25px] font-medium">
                                Building a product typically costs $2,000 - $10,000, but we offer this at a fraction of the cost.
                            </p>
                        </div>

                        <Image src="/assets/money-chain.png" alt="continent" width={190} height={208} className='lg:mt-0 mt-2 relative z-10 ' />
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Why