import React from 'react';
import { Container } from '@/components/Container/Container';
import Image from 'next/image';

const features = [
    {
        title: "Structured, practical learning programs",
        description: "Expert-led curriculums designed to build real-world competence.",
        icon: "📚" // Placeholder icon
    },
    {
        title: "Case-based tasks and project work",
        description: "Hands-on experience with real business scenarios.",
        icon: "💼"
    },
    {
        title: "Guided mentorship and coordinated support",
        description: "Direct feedback and guidance from industry professionals.",
        icon: "🤝"
    },
    {
        title: "Workforce readiness and professional skills",
        description: "Training in communication, collaboration, and execution.",
        icon: "🚀"
    },
    {
        title: "Employer services for hiring and onboarding",
        description: "Supporting companies in finding and integrating top talent.",
        icon: "🏢"
    }
];

const WorkforceSupport = () => {
    return (
        <section className="p-4 py-20 bg-white">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-blue-600 font-semibold tracking-wide uppercase mb-4">Core Offerings</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Practical Learning and Workforce Support for Real Career Progress
                    </h2>
                    <p className="text-lg text-gray-600">
                        Uptick Talent delivers expert-led programs that help individuals build practical skills across technical and non-technical fields. Our model uses structured curriculum, real-case exercises, and guided support to develop competence and workplace readiness.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-4 md:p-8 hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-2xl mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default WorkforceSupport;
