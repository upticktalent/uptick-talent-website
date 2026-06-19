import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
    return (
        <footer className='py-20 relative z-10 overflow-y-hidden'>
            <Image src="/assets/ellipse-r.png" width={422} height={640} alt="background" className='absolute top-0 right-0 z-10' />
            <Image src="/assets/ellipse-l.png" width={422} height={640} alt="background" className='absolute top-0 left-0 z-10' />

            <div className='mx-auto max-w-[1300px] w-11/12'>
                <div className='flex items-center justify-center'>
                    <div className='w-[512px]'>
                        <div className='flex items-center justify-center'>
                            <Image src="/assets/footer-logo.png" alt="logo" width={202} height={29} />
                        </div>

                        <p className='mt-4 text-center text-[#FAFAFAD9] text-base leading-[25px] font-medium'>
                            Build or grow your business with expert support, product development, and investor access.
                        </p>

                        <div className="flex justify-center">
                            <ul className='my-8 flex items-center space-x-6 text-[#fafafa] font-medium'>
                                <li>
                                    <Link href="/overview">Overview</Link>
                                </li>

                                <li>
                                    <Link href="/benefits">Benefits</Link>
                                </li>

                                <li>
                                    <Link href="/pricing">Pricing</Link>
                                </li>
                            </ul>
                        </div>

                        <p className="text-center text-sm text-[#FAFAFAD9]">
                            © Copyright 2025, All Rights Reserved by Uptick Talent.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer