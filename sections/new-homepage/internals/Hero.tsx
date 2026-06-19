import React from 'react';
import { Container } from '@/components/Container/Container';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';
import { HERO_BG, GREEPS, MONIEPOINT, DELOITTE, PALMPAY, TURING, NATIVELY, UBUNTU, AXA } from '@/public';
import Link from 'next/link';
const Hero = () => {
    return (
        <section className="relative w-full pt-32 pb-20 lg:pt-48 lg:pb-32 min-h-screen flex items-center bg-[#000] vector-black-bg overflow-hidden">
            <Image
                src={HERO_BG}
                alt="background"
                fill
                className="object-cover absolute top-0 left-0 z-0 opacity-50"
            />
            <Container>
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 px-4 md:px-0">
                    <div className="flex-1 space-y-8">
                        <div className="inline-block px-4 py-2 bg-blue-900/50 text-blue-300 border border-blue-800 rounded-full text-sm font-semibold tracking-wide uppercase">
                            We are
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            Preparing Africa’s Next Billion Workers for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Future of Opportunity</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
                            We are a modern pathway for African talent, combining structured learning, guided mentorship, and emerging career-readiness systems to help students and career seekers transition into high-growth opportunities.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/programs/tech">
                                <Button text="Get Started" />
                            </Link>
                            <Link href="/programs/map">
                                <Button text="Build Your Team" secondary />
                            </Link>
                        </div>
                        
                        <div className="pt-8 border-t border-gray-800">
                            <p className="text-sm text-gray-400 mb-4 uppercase tracking-wider">Alumni working at</p>
                            <div className="flex flex-wrap gap-8 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
                                <Image src={MONIEPOINT} alt="Moniepoint" className="h-8 w-auto hover:opacity-100" />
                                <Image src={PALMPAY} alt="PalmPay" className="h-8 w-auto hover:opacity-100" />
                                <Image src={TURING} alt="Turing" className="h-8 w-auto hover:opacity-100" />
                                <Image src={DELOITTE} alt="Deloitte" className="h-8 w-auto hover:opacity-100" />
                                {/* <Image src={UBUNTU} alt="Ubuntu" className="h-8 w-auto hover:opacity-100 rounded-full" /> */}
                                <Image src={NATIVELY} alt="NativelyAI" className="h-8 w-auto hover:opacity-100" />
                                <Image src={AXA} alt="AXA" className="h-8 w-auto hover:opacity-100" />
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full relative">
                        {/* Placeholder for Hero Image */}
                        <div className="relative w-full aspect-[4/3] perspective-1000">
                            {/* Abstract Glass Stack */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl transform rotate-3 scale-95 blur-sm" />
                            <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                                {/* Window Controls */}
                                <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2 bg-white/5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                </div>
                                {/* Content Area - Abstract Grid/Glow */}
                                <div className="flex-1 relative bg-gradient-to-br from-transparent to-black/40">
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
                                     <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
                                     {/* Subtle Grid Lines */}
                                     <div className="absolute inset-0 opacity-20" 
                                          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
                                     />
                                     
                                     {/* Active Grid Cells / Data Blocks */}
                                     {/* Bar Chart Simulation */}
                                     <div className="absolute bottom-10 left-10 w-8 bg-blue-500/40 rounded-t-sm backdrop-blur-md border border-blue-400/30 animate-bar-1" />
                                     <div className="absolute bottom-10 left-20 w-8 bg-purple-500/40 rounded-t-sm backdrop-blur-md border border-purple-400/30 animate-bar-2" />
                                     <div className="absolute bottom-10 left-30 w-8 bg-cyan-500/40 rounded-t-sm backdrop-blur-md border border-cyan-400/30 animate-bar-3" />
                                     
                                     {/* Floating Data Card */}
                                     <div className="absolute top-10 right-10 w-32 h-20 bg-gray-800/80 backdrop-blur-xl border border-white/10 rounded-lg p-3 flex flex-col justify-between shadow-lg animate-float-delayed">
                                         <div className="w-8 h-1 rounded-full bg-gray-600" />
                                         <div className="space-y-1">
                                             <div className="w-full h-1 rounded-full bg-gray-700" />
                                             <div className="w-2/3 h-1 rounded-full bg-gray-700" />
                                         </div>
                                         <div className="flex items-center gap-2">
                                             <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                             <div className="text-[10px] text-gray-400 font-mono">Active</div>
                                         </div>
                                     </div>

                                     {/* Scattered Active Cells */}
                                     <div className="absolute top-1/4 left-1/4 w-10 h-10 bg-white/5 border border-white/10 rounded-sm animate-pulse" />
                                     <div className="absolute top-1/3 left-1/2 w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-sm animate-pulse delay-700" />
                                </div>
                            </div>
                        </div>
                        <style jsx global>{`
                            @keyframes float {
                                0% { transform: translateY(0px); }
                                50% { transform: translateY(-10px); }
                                100% { transform: translateY(0px); }
                            }
                             @keyframes barHeight1 {
                                0%, 100% { height: 6rem; }
                                50% { height: 8rem; }
                            }
                            @keyframes barHeight2 {
                                0%, 100% { height: 4rem; }
                                50% { height: 7rem; }
                            }
                            @keyframes barHeight3 {
                                0%, 100% { height: 8rem; }
                                50% { height: 5rem; }
                            }
                            .animate-float {
                                animation: float 6s ease-in-out infinite;
                            }
                             .animate-float-delayed {
                                animation: float 7s ease-in-out infinite;
                                animation-delay: 1s;
                            }
                            .animate-bar-1 { animation: barHeight1 4s ease-in-out infinite; }
                            .animate-bar-2 { animation: barHeight2 5s ease-in-out infinite; }
                            .animate-bar-3 { animation: barHeight3 4.5s ease-in-out infinite; }
                        `}</style>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default Hero;
