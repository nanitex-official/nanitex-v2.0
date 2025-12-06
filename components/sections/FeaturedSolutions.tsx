"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Bus, GraduationCap, Stethoscope, ShoppingBag, Ticket, Users, Database } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const solutions = [
    {
        icon: Bus,
        title: "Vehicle Booking",
        desc: "Streamline transportation logistics with our smart booking system.",
    },
    {
        icon: GraduationCap,
        title: "School Management",
        desc: "Comprehensive platform for students, teachers, and administration.",
    },
    {
        icon: Stethoscope,
        title: "Hospital Management",
        desc: "Efficient healthcare management for patients and medical staff.",
    },
    {
        icon: ShoppingBag,
        title: "Shop Management",
        desc: "Inventory, sales, and customer tracking for retail businesses.",
    },
    {
        icon: Ticket,
        title: "Token System",
        desc: "Smart queue management to improve customer service flow.",
    },
    {
        icon: Users,
        title: "Faculty Management",
        desc: "Optimize staff allocation and academic resource planning.",
    },
];

export function FeaturedSolutions() {
    const containerRef = useRef<HTMLDivElement>(null);
    const meshRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Animated gradient mesh effect
        gsap.to(".solution-mesh", {
            backgroundPosition: "200% 200%",
            duration: 15,
            repeat: -1,
            ease: "none",
        });

        // Morphing blobs animation
        gsap.to(".solution-blob-1", {
            x: 50,
            y: -60,
            scale: 1.2,
            duration: 8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".solution-blob-2", {
            x: -40,
            y: 50,
            scale: 0.9,
            rotation: 180,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".solution-blob-3", {
            x: 30,
            y: 40,
            scale: 1.1,
            rotation: -90,
            duration: 12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // Animated grid lines
        gsap.to(".solution-grid-line", {
            strokeDashoffset: -1000,
            duration: 20,
            repeat: -1,
            ease: "none",
            stagger: 0.5,
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            }
        });

        // Header Animation
        tl.fromTo(".solution-header",
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
            }
        )
            // Card Animation
            .fromTo(".solution-item",
                { y: 50, opacity: 0, scale: 0.95 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "back.out(1.5)",
                },
                "-=0.4"
            );

    }, { scope: containerRef });

    return (
        <section id="solutions" ref={containerRef} className="py-24 bg-background relative overflow-hidden">
            {/* Animated Gradient Mesh Background */}
            <div className="solution-mesh absolute inset-0 opacity-30 pointer-events-none" 
                style={{
                    background: 'radial-gradient(circle at 20% 50%, rgba(10, 228, 72, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(10, 228, 72, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(10, 228, 72, 0.12) 0%, transparent 50%)',
                    backgroundSize: '200% 200%',
                    backgroundPosition: '0% 0%'
                }} 
            />

            {/* Morphing Blobs */}
            <div className="solution-blob-1 absolute top-20 right-20 w-[350px] h-[350px] bg-primary/10 blur-[120px] rounded-full pointer-events-none mix-blend-multiply" />
            <div className="solution-blob-2 absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-primary/8 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="solution-blob-3 absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-primary/12 blur-[90px] rounded-full pointer-events-none mix-blend-multiply" />

            {/* Animated Grid Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                        <path className="solution-grid-line" d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" className="text-primary/30" />
            </svg>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-20 text-center">
                    <div className="solution-header inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-6">
                        <Database className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="solution-header text-3xl md:text-5xl font-bold text-foreground mb-6">
                        Specialized <span className="text-primary">ERP Solutions</span>
                    </h2>
                    <p className="solution-header text-muted text-lg max-w-2xl mx-auto">
                        We develop robust ERP system software designed to streamline operations across various industries.
                        Built for scalability and backed by lifetime support.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {solutions.map((item, idx) => (
                        <div key={idx} className="solution-item flex flex-col items-center text-center group">
                            <div className="w-16 h-16 rounded-2xl bg-white border border-black/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300 shadow-sm">
                                <item.icon className="w-8 h-8 text-foreground group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                            <p className="text-muted leading-relaxed max-w-sm group-hover:text-foreground/80 transition-colors">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
