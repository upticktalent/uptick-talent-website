import React from 'react';
import { Container } from '@/components/Container/Container';
import { Button } from '@/components/Button/Button';

const FinalCTA = () => {
    return (
        <section className="py-24 bg-blue-900 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-400 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
            </div>
            
            <Container>
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                        Build Skills. Build Careers. Build Teams.
                    </h2>
                    <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
                        Uptick Talent provides structured pathways for individuals and practical support for organizations building teams.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button text="Get Started" />
                        <Button text="Build Your Team" secondary className="!border-white !text-white hover:bg-white/10" />
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default FinalCTA;
