"use client"

import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react';
import { LOGO } from '@/public';

const Navbar = () => {
    const [open, setOpen] = useState<boolean>(false);

    const mail: string = "mailto:info@upticktalent.africa";

    const navLinks = [
        { name: "Overview", href: "#overview" },
        { name: "Benefits", href: "#benefits" },
        { name: "Pricing", href: "#pricing" },
    ];

    return (
        <nav className="relative z-20 flex items-center justify-between py-6">
            <Link href="/">
                <Image src={LOGO} alt="logo" width={202} height={28} />
            </Link>

            <ul className='hidden lg:flex items-center space-x-8 text-[#fafafa] text-base'>
                <li className='font-medium '>
                    <Link href="#overview">Overview</Link>
                </li>

                <li className='font-medium '>
                    <Link href="#benefits">Benefits</Link>
                </li>

                <li className='font-medium '>
                    <Link href="#pricing">Pricing</Link>
                </li>
            </ul>

            <Link href={mail}>
                <button className='hidden lg:block lg:text-base text-sm border-2 border-[#FFFFFF33] py-2.5 px-6 rounded-[8px] bg-[#24242C]'>
                    Contact
                </button>
            </Link>

            {/* Mobile Hamburger */}
            <div className="lg:hidden block z-30">
                <button onClick={() => setOpen(!open)} className="text-white text-2xl cursor-pointer">
                    {open ? "☰" : "☰"}
                </button>
            </div>

            {open && (
                <div className="py-6 rounded-[14px] absolute top-20 left-0 w-full h-fit bg-[#0A0A0A] text-white flex flex-col items-center justify-center space-y-6 transition-all duration-300 z-20">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} onClick={() => setOpen(false)} className="text-[15px] font-medium">
                            {link.name}
                        </Link>
                    ))}
                    <Link href={mail}>
                        <button
                            onClick={() => {
                                setOpen(false);
                            }}
                            className="border-2 border-[#FFFFFF33] py-2.5 px-6 rounded-[8px] bg-[#24242C]"
                        >
                            Contact
                        </button>
                      </Link>
                </div>
            )}
        </nav>
    )
}

export default Navbar