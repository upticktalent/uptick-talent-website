import React from 'react';
import { Container } from '@/components/Container/Container';

const stats = [
    {
        value: "90%",
        label: "Job placement rate among learners who completed programs"
    },
    {
        value: "Alumni",
        label: "Contributing at leading organizations across Africa and globally"
    },
    {
        value: "Multiple",
        label: "Programs delivered across multiple learning tracks"
    },
    {
        value: "Growing",
        label: "Learner communities across several regions"
    }
];

const Traction = () => {
    return (
        <section className="py-20 bg-blue-900 text-white">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-blue-300 font-semibold tracking-wide uppercase mb-4">Traction & Early Results</p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Measured Outcomes That Demonstrate Program Effectiveness
                    </h2>
                    <p className="text-blue-100 text-lg">
                        These outcomes reflect the performance of our learning model and inform ongoing improvements.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center p-6 bg-blue-800 rounded-xl border border-blue-700">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-4">{stat.value}</div>
                            <p className="text-blue-200">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Traction;
