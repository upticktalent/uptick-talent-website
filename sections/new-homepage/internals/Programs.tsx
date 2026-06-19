import React from 'react';
import { Container } from '@/components/Container/Container';
import Link from 'next/link';

const programs = [
    {
        title: "Secondary School Programs",
        description: "Introductory pathways that build confidence and foundational capability.",
        color: "bg-yellow-50 border-yellow-100",
        link: "/programs/beginners"
    },
    {
        title: "Technology Programs",
        description: "Tracks that develop skills in engineering, design, data, and digital tools.",
        color: "bg-blue-50 border-blue-100",
        link: "/programs/tech"
    },
    {
        title: "Business & Innovation Programs",
        description: "Training in operations, product, analysis, and problem-solving.",
        color: "bg-green-50 border-green-100",
        link: "/programs/business"
    },
    {
        title: "Startup Programs",
        description: "Frameworks for exploring and developing early-stage venture ideas.",
        color: "bg-purple-50 border-purple-100",
        link: "/programs/business"
    },
    {
        title: "Workforce Services for Employers",
        description: "Support for hiring, onboarding, and compliance workflows.",
        color: "bg-gray-50 border-gray-100",
        link: "/programs/map"
    }
];

const Programs = () => {
    return (
        <section className="p-4 py-20 bg-white">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-blue-600 font-semibold tracking-wide uppercase mb-4">Programs</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Programs Built for Practical Skill Development and Career Progress
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program, index) => (
                        <div key={index} className={`p-4 md:p-8 rounded-xl border ${program.color} hover:shadow-lg transition-shadow duration-300 flex flex-col`}>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{program.title}</h3>
                            <p className="text-gray-600 mb-6 flex-1">{program.description}</p>
                            <div>
                                <Link href={program.link} className="text-blue-600 font-semibold text-sm hover:underline cursor-pointer">
                                    Learn More →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Programs;
