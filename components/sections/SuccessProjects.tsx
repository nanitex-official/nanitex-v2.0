"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "FinTech Dashboard",
        category: "Web Application",
        year: "2024",
        description: "A comprehensive financial analytics platform with real-time data visualization.",
        image: "/placeholder-project-1.jpg",
        gradient: "from-blue-600 to-cyan-500",
    },
    {
        title: "HealthCore Systems",
        category: "ERP Solution",
        year: "2023",
        description: "Integrated hospital management system for streamlining patient care and operations.",
        image: "/placeholder-project-2.jpg",
        gradient: "from-emerald-600 to-teal-500",
    },
    {
        title: "Luxe Commerce",
        category: "E-Commerce",
        year: "2024",
        description: "Premium shopping experience with AI-driven recommendations and 3D product view.",
        image: "/placeholder-project-3.jpg",
        gradient: "from-purple-600 to-pink-500",
    },
    {
        title: "Urban Logistics",
        category: "Mobile App",
        year: "2023",
        description: "Smart fleet management and tracking application for modern logistics companies.",
        image: "/placeholder-project-4.jpg",
        gradient: "from-orange-600 to-amber-500",
    },
];

export function SuccessProjects() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const sections = gsap.utils.toArray<HTMLElement>(".project-card");
        let mm = gsap.matchMedia();

        // Desktop: Horizontal Scroll
        mm.add("(min-width: 768px)", () => {
            gsap.to(sections, {
                xPercent: -100 * (sections.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (sections.length - 1),
                    end: () => "+=" + containerRef.current!.offsetWidth,
                },
            });
        });

        // Mobile: Fade Up Animation per card element
        mm.add("(max-width: 767px)", () => {
            sections.forEach((section) => {
                const targets = section.querySelectorAll(".animate-target");

                gsap.from(targets, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                });
            });
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative bg-background overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none mix-blend-multiply animate-pulse" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }} />

            <div className="absolute top-0 left-0 w-full p-6 md:p-10 z-10 pointer-events-none mix-blend-darken">
                <h2 className="text-foreground font-bold text-3xl md:text-4xl uppercase tracking-tighter">Selected Works</h2>
            </div>

            <div ref={scrollContainerRef} className="flex flex-col md:flex-row md:w-[400vw] h-auto md:h-screen">
                {projects.map((project, idx) => (
                    <div key={idx} className={`project-card w-full md:w-screen min-h-screen md:h-screen flex items-center justify-center bg-background border-b md:border-b-0 md:border-r border-black/5 relative py-20 md:py-0`}>
                        {/* Background Gradient/Image */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5`} />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/0 via-white/50 to-white/90 pointer-events-none" />

                        <div className="relative z-10 max-w-4xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                            {/* Text Content */}
                            <div className="space-y-6 order-2 md:order-1">
                                <div className="flex items-center gap-4 text-primary font-mono text-sm animate-target">
                                    <span>{project.category}</span>
                                    <span>—</span>
                                    <span>{project.year}</span>
                                </div>
                                <h3 className="text-4xl md:text-7xl font-bold text-foreground leading-tight animate-target">
                                    {project.title}
                                </h3>
                                <p className="text-muted text-lg leading-relaxed max-w-md animate-target">
                                    {project.description}
                                </p>
                                <Link href="#" className="inline-flex items-center gap-2 text-foreground border-b-2 border-black pb-1 hover:text-primary hover:border-primary transition-all duration-300 group animate-target transform hover:translate-x-1">
                                    View Case Study
                                    <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>

                            {/* Visual/Image Placeholder */}
                            <div className="order-1 md:order-2 aspect-video bg-gradient-to-br from-black/5 to-black/0 rounded-2xl border border-black/10 p-8 relative overflow-hidden group shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/20 animate-target transition-all duration-300 transform hover:scale-105">
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                                <div className="w-full h-full bg-white/40 rounded-lg flex items-center justify-center border border-white/20">
                                    <span className="text-black/20 font-bold text-xl md:text-2xl uppercase tracking-widest">Project Preview</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
