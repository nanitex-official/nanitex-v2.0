"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import Link from "next/link";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const floatingElementsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        // Floating particles animation (antigravity effect)
        const particles = floatingElementsRef.current?.querySelectorAll(".floating-particle");
        if (particles) {
            particles.forEach((particle, idx) => {
                gsap.to(particle, {
                    y: -100 - Math.random() * 200,
                    x: (Math.random() - 0.5) * 100,
                    opacity: 0,
                    duration: 3 + Math.random() * 2,
                    repeat: -1,
                    repeatDelay: 1,
                    ease: "power1.inOut",
                    delay: idx * 0.1,
                });
            });
        }

        // Animate background elements with complex motion
        tl.from(".hero-bg-1", {
            scale: 0,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out",
        }, 0)
            .from(".hero-bg-2", {
                scale: 0,
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
            }, 0.2)
            .from(".hero-bg-3", {
                scale: 0,
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
            }, 0.4);

        // Text animations with stagger and perspective
        tl.from(".hero-text", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out",
        }, 0.3);

        // Button animations with bounce
        tl.from(".hero-btn", {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
        }, "-=0.4");

        // Continuous flowing background animation
        gsap.to(".hero-bg-1", {
            y: 40,
            x: 20,
            duration: 8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".hero-bg-2", {
            y: -50,
            x: -30,
            duration: 9,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".hero-bg-3", {
            y: 60,
            rotation: 360,
            duration: 12,
            repeat: -1,
            ease: "sine.inOut",
        });

        // Magnetic text effect - characters float individually
        const characters = document.querySelectorAll(".char-float");
        if (characters.length > 0) {
            characters.forEach((char, idx) => {
                gsap.to(char, {
                    y: Math.sin(idx * 0.3) * 20,
                    duration: 2 + idx * 0.1,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });
        }

        // Hover animation for text
        const headings = containerRef.current?.querySelectorAll("h1, h2, p");
        if (headings) {
            headings.forEach((heading) => {
                heading.addEventListener("mouseenter", () => {
                    gsap.to(heading, {
                        scale: 1.05,
                        duration: 0.4,
                        ease: "power2.out",
                    });
                });

                heading.addEventListener("mouseleave", () => {
                    gsap.to(heading, {
                        scale: 1,
                        duration: 0.4,
                        ease: "power2.out",
                    });
                });
            });
        }

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
            {/* Animated Background Glow Elements */}
            <div className="hero-bg-1 absolute top-20 right-20 w-[300px] h-[300px] bg-primary/20 blur-[100px] rounded-full pointer-events-none mix-blend-multiply" />
            <div className="hero-bg-2 absolute bottom-32 left-1/4 w-[400px] h-[400px] bg-primary/15 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="hero-bg-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none mix-blend-multiply" />

            {/* Floating Particles - Antigravity Effect */}
            <div ref={floatingElementsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="floating-particle absolute w-2 h-2 rounded-full bg-primary/30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            filter: `blur(${Math.random() * 2}px)`,
                        }}
                    />
                ))}
            </div>

            {/* Animated Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none opacity-30" />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <h2 className="hero-text text-lg md:text-xl font-medium text-primary mb-6 tracking-wide uppercase">
                    Innovating Beyond Limits
                </h2>
                <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground mb-8 leading-[1.1]">
                    Empower Your Business<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-primary inline-block animate-pulse">Every Step of the Way</span>
                </h1>
                <p className="hero-text text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                    Whether it's optimizing IT infrastructure, enhancing software, web, and app development,
                    or driving digital transformation, we are committed to helping.
                </p>

                <div className="hero-btn flex flex-wrap justify-center gap-4">
                    <Magnetic>
                        <Link href="#contact" className="inline-block">
                            <button className="group flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-primary/60 relative overflow-hidden">
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Your Project
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
                            </button>
                        </Link>
                    </Magnetic>
                    <Magnetic>
                        <Link href="#services" className="inline-block">
                            <button className="px-8 py-4 rounded-full text-lg font-bold text-foreground border-2 border-black/10 hover:bg-black hover:text-white hover:border-black transition-all duration-300 transform hover:scale-110 relative group overflow-hidden">
                                <span className="relative z-10">Learn More</span>
                                <div className="absolute inset-0 bg-black scale-0 group-hover:scale-100 transition-transform duration-300 origin-center rounded-full" />
                            </button>
                        </Link>
                    </Magnetic>
                </div>
            </div>
        </section>
    );
}
