import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/Container/Container';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';
import { STUDENTS_MAIN, CAREER_SEEKERS, EMPLOYERS } from '@/public';

const WhoWeServe = () => {
    return (
        <section className="p-4 py-20 lg:py-32 bg-gray-50">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Designed for Learners and Companies Across Africa</h2>
                    <p className="text-lg text-gray-600">
                        Whether you're just starting out, looking to pivot, or building a world-class team, we have a path for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1: Students */}
                    <Link href="/programs/beginners" className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 block">
                        <div className="relative h-64 w-full overflow-hidden">
                            <Image
                                src={STUDENTS_MAIN}
                                alt="Students"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="p-4 md:p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Students</h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Get handy skills that prepare you for the future of work while you study.
                            </p>
                            <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                                Learn More 
                                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </div>
                        </div>
                    </Link>

                    {/* Card 2: Career Seekers */}
                    <Link href="/programs/tech" className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 block">
                        <div className="relative h-64 w-full overflow-hidden">
                            <Image
                                src={CAREER_SEEKERS}
                                alt="Career Seekers"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="p-4 md:p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Career Seekers</h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Pivot into tech or business with our hands-on training and mentorship.
                            </p>
                            <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                                Get Started
                                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </div>
                        </div>
                    </Link>

                    {/* Card 3: Employers */}
                    <Link href="/programs/map" className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 block">
                         <div className="relative h-64 w-full overflow-hidden">
                            <Image
                                src={EMPLOYERS}
                                alt="Employers"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="p-4 md:p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Employers</h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Hire supervised, project-ready talent to build your next big thing.
                            </p>
                            <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                                Hire Talent
                                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </div>
                        </div>
                    </Link>
                </div>
            </Container>
        </section>
    );
};

export default WhoWeServe;
