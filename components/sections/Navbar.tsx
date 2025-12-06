"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/70 backdrop-blur-md border-b border-black/5" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter text-foreground">
                    Nanite<span className="text-primary">X</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
                    <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
                    <Link href="#testimonials" className="hover:text-primary transition-colors">Testimonials</Link>
                    <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
                    <Magnetic>
                        <Link href="#contact" className="inline-block">
                            <button className="bg-primary text-white px-5 py-2 rounded-full font-semibold hover:bg-primary/90 transition-all">
                                Get Started
                            </button>
                        </Link>
                    </Magnetic>
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-black/5 p-6 flex flex-col gap-6 items-center text-foreground">
                    <Link href="#services" onClick={() => setIsOpen(false)}>Services</Link>
                    <Link href="#testimonials" onClick={() => setIsOpen(false)}>Testimonials</Link>
                    <Link href="#contact" onClick={() => setIsOpen(false)}>Contact</Link>
                    <button className="bg-primary text-white px-8 py-3 rounded-full font-semibold w-full">
                        Get Started
                    </button>
                </div>
            )}
        </nav>
    );
}
