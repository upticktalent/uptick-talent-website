import Image from 'next/image'
import React from 'react'

const PaymentPlan = () => {
    return (
        <section id="pricing" className='py-20 relative z-20'>
            <Image src="/assets/why1.png" width={392} height={942} alt="background" className='absolute -top-40 left-0 rotate-180 -z-10' />

            <div className='mx-auto max-w-[1300px] w-11/12'>
                <div className='flex items-center justify-center'>
                    <div className='lg:w-[604px]'>
                        <h2 className='text-[28px] lg:text-[40px] text-center font-semibold text-[#fafafa]'>
                            Choose a Payment Plan That Works for You
                        </h2>
                        <p className="mt-2 text-center text-[#FAFAFAD9] text-base lg:text-[20px] leading-[30px] font-medium">
                            Join the program with a flexible payment plan and a shared goal.
                        </p>
                    </div>
                </div>

                <div className='mt-10 lg:mt-20 flex items-center justify-center'>
                    <div className='lg:w-[905px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:gap-6 lg:space-y-0 space-y-6'>
                        <div
                            style={{
                                background: "linear-gradient(137.34deg, rgba(20, 20, 23, 0.16) 23.98%, rgba(119, 119, 128, 0.16) 65.73%)",
                                backdropFilter: "blur(11.699999809265137px)",
                                border: "1px solid linear-gradient(81.07deg, #292930 53.33%, rgba(71, 123, 255, 0.05) 93.73%)",
                            }}
                            className="relative py-[40px] px-6 rounded-[24px] "
                        >
                            <p className='text-[#fafafa] font-medium text-[20px] '>Upfront</p>

                            <div className='mt-8 text-[#fafafa]'>
                                <p className='text-[30px] lg:text-[48px] font-semibold'>$500</p>
                                <p className='mt-2 text-sm lg:text-base text-[#FAFAFAD9]'>one time</p>
                            </div>

                            <button className="my-10 w-full h-fit bg-[linear-gradient(to_right,_#477bff,_#2b4a99)] rounded-[12px] from-[#477bff] to-[#2b4a99] flex items-center space-x-2 px-5 py-[14.5px] text-white ">
                                Apply Now
                            </button>

                            <ul className='space-y-4'>
                                <li className='text-[#FAFAFAD9] text-sm lg:text-[15px] font-medium flex items-center space-x-2'>
                                    <Image src="/assets/check.png" alt="check icon" width={20} height={20} />

                                    <span>
                                        Equity or Revenue Sharing
                                    </span>
                                </li>

                                <li className='text-[#FAFAFAD9] text-sm lg:text-[15px] font-medium flex items-center space-x-2'>
                                    <Image src="/assets/check.png" alt="check icon" width={20} height={20} />

                                    <span>
                                        Pay once and {"you're"} in
                                    </span>
                                </li>
                            </ul>
                        </div>

                        <div
                            style={{
                                background: "linear-gradient(137.34deg, rgba(20, 20, 23, 0.16) 23.98%, rgba(119, 119, 128, 0.16) 65.73%)",
                                backdropFilter: "blur(11.699999809265137px)",
                                border: "1px solid linear-gradient(81.07deg, #292930 53.33%, rgba(71, 123, 255, 0.05) 93.73%)",
                            }}
                            className="relative py-[40px] px-6 rounded-[24px] p-6"
                        >
                            <p className='text-[#fafafa] font-medium text-[20px] '>Instalment</p>

                            <div className='mt-8 text-[#fafafa]'>
                                <p className='text-[30px] lg:text-[48px] font-semibold'>$600</p>
                                <p className='mt-2 text-sm lg:text-base text-[#FAFAFAD9]'>3 payments of $200</p>
                            </div>

                            <button className="my-10 w-full h-fit bg-[#24242C] rounded-[12px] flex items-center space-x-2 px-5 py-[14.5px] text-white ">
                                Apply Now
                            </button>

                            <ul className='space-y-4'>
                                <li className='text-[#FAFAFAD9] text-sm lg:text-[15px] font-medium flex items-center space-x-2'>
                                    <Image src="/assets/check.png" alt="check icon" width={20} height={20} />

                                    <span>
                                        Equity or Revenue Sharing
                                    </span>
                                </li>

                                <li className='text-[#FAFAFAD9] text-sm lg:text-[15px] font-medium flex items-center space-x-2'>
                                    <Image src="/assets/check.png" alt="check icon" width={20} height={20} />

                                    <span>
                                        Pay in parts, slightly higher total
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PaymentPlan