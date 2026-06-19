/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
import Image from 'next/image'
import React from 'react'

type FeatureType = {
    title: string;
    description: string;
    icon: string;
}

const features: FeatureType[] = [
    {
        title: '1-on-1 Venture Support',
        description: 'Work directly with experienced venture builders to shape your idea, refine your strategy, and stay on track through weekly check-ins and ongoing guidance.',
        icon: '/assets/feature-1.png',
    },
    {
        title: 'Product Development',
        description: `We'll help you design and build your MVP, handling everything from UX to development, so you can test fast, learn quickly, and move with confidence.`,
        icon: '/assets/feature-2.png',
    },
    {
        title: 'Business Planning',
        description: 'Get support in creating a clear product vision, business model, and go-to market strategy tailored to your idea and market opportunity.',
        icon: '/assets/feature-3.png',
    },
    {
        title: 'Investor Readiness',
        description: `We'll work with you to build a pitch deck, understand your valuation, and prepare for real conversations with investors.`,
        icon: '/assets/feature-4.png',
    },
    {
        title: 'Marketing & Growth',
        description: `After your MVP is launched, we provide one month of hands-on marketing and traction support to help you attract early users and gain visibility.`,
        icon: '/assets/feature-5.png',
    }
]

const Features = () => {
    return (
        <section id="overview" className='py-20 mx-auto max-w-[1300px] w-11/12'>
            <div>
                <h2 className='font-semibold text-[30px] lg:text-[40px] text-[#fafafa] '>What You'll Get</h2>
                <p className="mt-2 text-[#FAFAFAD9] text-base lg:text-[20px] leading-[22px] lg:leading-[30px] font-medium">
                    Everything you need to launch a new idea or grow your existing business.
                </p>
            </div>

            <div className='mt-10 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4'>
                {
                    features.map((feature, index) => (
                        <div key={feature.title}
                            style={{
                                background: "linear-gradient(137.34deg, rgba(20, 20, 23, 0.16) 23.98%, rgba(119, 119, 128, 0.16) 65.73%)",
                                border: "1px solid linear-gradient(81.07deg, #292930 53.33%, rgba(71, 123, 255, 0.05) 93.73%)",                              
                            }}
                            className={`${index > 2 ? 'lg:col-span-3' : 'lg:col-span-2'} relative py-[40px] px-6 rounded-[24px] p-6`}
                        >
                            <Image src="/assets/ellipse.png" alt="ellipse" width={120} height={120} className='absolute top-0 left-0 z-10' />
                            <div className="relative z-20">
                                <Image src={feature.icon} alt="icon" width={48} height={48} className='mb-6' />
                                <h3 className='font-semibold text-[24px] text-[#fafafa] mb-2'>
                                    {feature.title}
                                </h3>
                                <p className="text-[#FAFAFAD9] text-base leading-[25px] font-medium">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </section >
    )
}

export default Features