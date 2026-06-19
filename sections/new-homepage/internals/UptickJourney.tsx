import React from 'react';
import { Container } from '@/components/Container/Container';
import { Search, School, Engineering, Group, Work, Business } from '@mui/icons-material';

const steps = [
    {
        icon: Search,
        title: "Explore Roles and Skills",
        description: "Learners understand relevant career paths and identify areas of interest across technical and non-technical domains."
    },
    {
        icon: School,
        title: "Learn Through Structured Programs",
        description: "Programs follow defined modules, practical exercises, and measurable expectations."
    },
    {
        icon: Engineering,
        title: "Build Experience Through Projects",
        description: "Learners complete real or simulated business tasks that demonstrate capability."
    },
    {
        icon: Group,
        title: "Receive Guided Support",
        description: "Group sessions, feedback, and coordinator oversight support learner progression."
    },
    {
        icon: Work,
        title: "Gain Workforce Readiness",
        description: "Training reinforces communication, documentation, collaboration, and execution skills."
    },
    {
        icon: Business,
        title: "Support for Employers",
        description: "We help companies identify capable talent and support onboarding, compliance, and early workforce operations."
    }
];

const UptickJourney = () => {
    return (
        <section className="p-4 py-20 bg-gray-50">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-blue-600 font-semibold tracking-wide uppercase mb-4">The Uptick Journey</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        A Structured Pathway From Learning to Workplace Performance
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative bg-white p-4 md:p-8 rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all duration-300">
                           <div className="relative z-10">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                                    <step.icon fontSize="medium" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {step.description}
                                </p>
                           </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default UptickJourney;
