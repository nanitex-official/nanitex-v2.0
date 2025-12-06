"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import {
    Rocket, // for Startups
    Briefcase, // for Business
    Building2, // for Enterprise
    Store, // for E-commerce
    Lightbulb, // for Innovation
    Landmark, // for Fintech
    BrainCircuit, // for AI
} from "lucide-react";

export function ClientMarquee() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    const clients = [
        { name: "Innovative Startups", icon: Rocket },
        { name: "Growing Businesses", icon: Briefcase },
        { name: "Enterprises", icon: Building2 },
        { name: "Fintech Solutions", icon: Landmark },
        { name: "AI Startups", icon: BrainCircuit },
        { name: "E-commerce Brands", icon: Store },
        { name: "Tech Pioneers", icon: Lightbulb },
        // Repeat for continuous scroll
        { name: "Innovative Startups", icon: Rocket },
        { name: "Growing Businesses", icon: Briefcase },
        { name: "Enterprises", icon: Building2 },
        { name: "Fintech Solutions", icon: Landmark },
        { name: "AI Startups", icon: BrainCircuit },
        { name: "E-commerce Brands", icon: Store },
        { name: "Tech Pioneers", icon: Lightbulb },
    ];

    useGSAP(() => {
        const width = trackRef.current!.scrollWidth / 2; // Assuming duplication

        gsap.to(trackRef.current, {
            x: -width,
            duration: 30, // Slower for readability
            ease: "none",
            repeat: -1,
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-20 bg-background border-b border-black/5 relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
                <p className="text-primary font-medium tracking-wide uppercase mb-2">Trusted Partners</p>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    We Help Various <span className="text-primary">Startups & Businesses</span>
                </h3>
            </div>

            <div className="relative w-full overflow-hidden">
                {/* Gradient masks for smooth fade edges - Light Theme Adjusted */}
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10" />
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10" />

                <div ref={trackRef} className="flex gap-16 whitespace-nowrap pl-16">
                    {clients.map((client, idx) => (
                        <div key={idx} className="flex items-center gap-4 text-muted hover:text-foreground transition-colors cursor-default">
                            <client.icon className="w-8 h-8 md:w-10 md:h-10 text-primary/70" />
                            <span className="text-xl md:text-2xl font-bold uppercase tracking-wider">{client.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
