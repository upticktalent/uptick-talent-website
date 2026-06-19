import React from 'react';
import { Container } from '@/components/Container/Container';
import Image from 'next/image';

const testimonials = [
    {
        name: "Dorcas Bamisile",
        role: "Frontend Engineering Track",
        quote: "Uptick provided structure, clarity, and practical work that helped me grow.",
        initials: "DB"
    },
    {
        name: "Emmanuel Odewale",
        role: "Fullstack Engineering Track",
        quote: "Uptick transformed me from a beginner to a mid-level engineer who thinks about architecture and scalability, not just code. The mentorship was exceptional, breaking down complex concepts with clarity, and the supportive community turned strangers into family. I haven't regretted a single day of this priceless journey.",
        initials: "EO"
    },
    {
        name: "Yusuf Abdullahi",
        role: "Frontend Engineering Track",
        quote: "The program significantly improved my professional experiences, communication skills, problem-solving abilities, and my capacity for effective group collaboration.",
        initials: "YA"
    },
    {
        name: "Latunde Nifemi",
        role: "Frontend Engineering Track",
        quote: "I thoroughly enjoyed the learning phase and the opportunity to apply my skills to hands-on projects.",
        initials: "LN"
    },
    {
        name: "Ashibudike Ochonogor",
        role: "Backend Engineering Track",
        quote: "The rigorous weekly tasks and the high-quality final project at Uptick laid a solid foundation for my career.",
        initials: "AO"
    }
];

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 2,
    slidesToSlide: 1,
    partialVisibilityGutter: 40
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 2,
    slidesToSlide: 1,
    partialVisibilityGutter: 30
  },
  mobile: {
    breakpoint: { max: 768, min: 0 },
    items: 1,
    slidesToSlide: 1, 
    partialVisibilityGutter: 30
  }
};

const CustomDot = ({ onClick, ...rest }: any) => {
  const {
    active
  } = rest;
  return (
    <button
      className={`${active ? 'bg-gradient-to-r from-blue-600 to-blue-800 w-8' : 'bg-gray-300 w-3 hover:bg-blue-400'} h-3 rounded-full mx-1 transition-all duration-300`}
      onClick={() => onClick()}
    />
  );
};

const CustomRightArrow = ({ onClick, ...rest }: any) => {
  const {
    onMove,
    carouselState: { currentSlide, deviceType }
  } = rest;
  // onMove means if dragging or swiping in progress.
  return (
    <button
      className="absolute right-0 z-10 p-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all outline-none"
      onClick={() => onClick()}
    >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
    </button>
  );
};

const CustomLeftArrow = ({ onClick, ...rest }: any) => {
  const {
    onMove,
    carouselState: { currentSlide, deviceType }
  } = rest;
  return (
     <button
      className="absolute left-0 z-10 p-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all outline-none"
      onClick={() => onClick()}
    >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
    </button>
  );
};

const Testimonials = () => {
    // ... existing stats ...
    return (
        <section className="p-4 py-20 bg-gray-50 border-t border-gray-100">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-blue-600 font-semibold tracking-wide uppercase mb-4">Learner Feedback</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Hear from our Alumni</h2>
                </div>
                
                <div className="relative max-w-[1440px] mx-auto px-4 md:px-12 pb-12">
                     <Carousel
                        swipeable={true}
                        draggable={true}
                        showDots={true}
                        responsive={responsive}
                        ssr={false} // Disable SSR to ensure autoPlay works reliably on client without deviceType
                        infinite={true}
                        autoPlay={true}
                        autoPlaySpeed={3000}
                        shouldResetAutoplay={false}
                        keyBoardControl={true}
                        customTransition="all .5s"
                        transitionDuration={500}
                        containerClass="carousel-container pb-12"
                        customRightArrow={<CustomRightArrow />}
                        customLeftArrow={<CustomLeftArrow />}
                        customDot={<CustomDot />}
                        renderDotsOutside={true}
                        dotListClass="custom-dot-list-style flex justify-center mt-8"
                        itemClass="px-4 py-4"
                    >
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 flex flex-col h-full relative group min-h-[400px]">
                                 <div className="absolute top-6 right-6 text-blue-100 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.936 14.929 15.12C15.537 14.305 16.425 13.633 17.593 13.104C18.153 12.864 18.669 12.72 19.141 12.672V19.968H19.957V12.192C19.957 7.776 17.305 5.568 12.721 5.568V11.232C13.201 11.232 13.681 11.376 14.161 11.664C14.641 11.952 14.929 12.336 15.025 12.816C15.025 13.92 14.833 14.832 14.449 15.552C14.065 16.272 13.489 16.752 12.721 16.992V21H14.017ZM8.017 21L8.017 18C8.017 16.896 8.321 15.936 8.929 15.12C9.537 14.305 10.425 13.633 11.593 13.104C12.153 12.864 12.669 12.72 13.141 12.672V19.968H13.957V12.192C13.957 7.776 11.305 5.568 6.721 5.568V11.232C7.201 11.232 7.681 11.376 8.161 11.664C8.641 11.952 8.929 12.336 9.025 12.816C9.025 13.92 8.833 14.832 8.449 15.552C8.065 16.272 7.489 16.752 6.721 16.992V21H8.017Z" />
                                    </svg>
                                </div>

                                <div className="flex-1 mb-8">
                                    <p className="text-gray-600 italic leading-relaxed text-lg">
                                        "{testimonial.quote}"
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 mt-auto">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm shrink-0">
                                        {testimonial.initials}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{testimonial.name}</p>
                                        <p className="text-sm text-blue-600 font-medium">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>
            </Container>
             <style jsx global>{`
                .react-multi-carousel-dot--active button {
                    background: #2563eb !important;
                }
                .react-multi-carousel-dot button {
                    border-color: #2563eb !important;
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
